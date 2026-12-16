<?php
// 11 — PHP: webhook/laporan HTML itinerary Japan Travel.
// Peran: halaman laporan yang bisa ditaruh di shared hosting murah, plus
// penerima webhook sederhana (POST JSON {"jpy":3280} -> balasan konversi).
// Dijalankan: php report.php [path/itinerary.json]      (CLI: teks + kanonik)
//             php -S 127.0.0.1:8768 report.php          (web: laporan HTML)
declare(strict_types=1);

function loadItinerary(?string $path): array {
    $file = $path ?? __DIR__ . '/../shared/itinerary.json';
    $data = json_decode((string) file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
    return $data;
}

function budgetStatus(int $totalJpy, array $rules): string {
    if ($totalJpy < $rules['hematBelowJpy']) return 'hemat';
    if ($totalJpy > $rules['borosAboveJpy']) return 'boros';
    return 'normal';
}

function summarize(array $it): array {
    $total = 0;
    $counts = ['hemat' => 0, 'normal' => 0, 'boros' => 0];
    foreach ($it['days'] as $d) {
        $total += $d['budget']['totalJpy'];
        $counts[budgetStatus($d['budget']['totalJpy'], $it['budgetRules'])]++;
    }
    return [
        'totalJpy' => $total,
        'counts' => $counts,
        'krw' => (int) round($total * $it['rates']['jpyToKrw']),
        'idr' => (int) round($total * $it['rates']['jpyToIdr']),
    ];
}

function canonicalLine(array $it): string {
    $s = summarize($it);
    return sprintf(
        'TOTAL_JPY=%d HEMAT=%d NORMAL=%d BOROS=%d KRW=%d IDR=%d',
        $s['totalJpy'], $s['counts']['hemat'], $s['counts']['normal'],
        $s['counts']['boros'], $s['krw'], $s['idr']
    );
}

$it = loadItinerary($argv[1] ?? null);

if (PHP_SAPI === 'cli') {
    foreach ($it['days'] as $d) {
        printf(
            "Hari %d · %s · %s · ¥%s [%s]\n",
            $d['day'], $d['date'], $d['city'],
            number_format($d['budget']['totalJpy'], 0, ',', '.'),
            budgetStatus($d['budget']['totalJpy'], $it['budgetRules'])
        );
    }
    echo canonicalLine($it), PHP_EOL;
    return;
}

// Mode web: POST webhook konversi, GET laporan HTML.
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $payload = json_decode((string) file_get_contents('php://input'), true);
    $jpy = $payload['jpy'] ?? null;
    header('Content-Type: application/json; charset=utf-8');
    if (!is_numeric($jpy)) {
        http_response_code(400);
        echo json_encode(['error' => 'field jpy wajib berupa angka']);
        return;
    }
    echo json_encode([
        'jpy' => $jpy + 0,
        'krw' => (int) round($jpy * $it['rates']['jpyToKrw']),
        'idr' => (int) round($jpy * $it['rates']['jpyToIdr']),
    ]);
    return;
}

$s = summarize($it);
header('Content-Type: text/html; charset=utf-8');
?>
<!doctype html>
<html lang="id">
<head><meta charset="utf-8"><title>Laporan Itinerary Japan Travel</title></head>
<body>
<h1><?= htmlspecialchars($it['trip']['title']) ?></h1>
<p>Total kebutuhan harian: ¥<?= number_format($s['totalJpy'], 0, ',', '.') ?>
   (KRW <?= number_format($s['krw'], 0, ',', '.') ?> ·
    Rp<?= number_format($s['idr'], 0, ',', '.') ?>)</p>
<table border="1" cellspacing="0" cellpadding="6">
<tr><th>Hari</th><th>Tanggal</th><th>Kota</th><th>Judul</th><th>Anggaran</th><th>Status</th></tr>
<?php foreach ($it['days'] as $d): ?>
<tr>
  <td><?= $d['day'] ?></td>
  <td><?= htmlspecialchars($d['date']) ?></td>
  <td><?= htmlspecialchars($d['city']) ?></td>
  <td><?= htmlspecialchars($d['title']) ?></td>
  <td>¥<?= number_format($d['budget']['totalJpy'], 0, ',', '.') ?></td>
  <td><?= budgetStatus($d['budget']['totalJpy'], $it['budgetRules']) ?></td>
</tr>
<?php endforeach; ?>
</table>
<p><code><?= canonicalLine($it) ?></code></p>
</body>
</html>
