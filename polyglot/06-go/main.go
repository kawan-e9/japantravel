// 06 — Go: microservice endpoint jadwal/kurs cepat Japan Travel.
// Peran: layanan kecil yang start-nya instan dan binary-nya tunggal —
// cocok untuk endpoint /summary, /days, /convert di server kecil / VPS.
// Dijalankan: go run . [port]        (default 8767)
//             go run . --summary     (cetak baris kanonik lalu keluar)
package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
)

type DayBudget struct {
	TransportJpy  int `json:"transportJpy"`
	FoodJpy       int `json:"foodJpy"`
	AttractionJpy int `json:"attractionJpy"`
	TotalJpy      int `json:"totalJpy"`
}

type ItineraryDay struct {
	Day     int       `json:"day"`
	Date    string    `json:"date"`
	Weekday string    `json:"weekday"`
	City    string    `json:"city"`
	Title   string    `json:"title"`
	Budget  DayBudget `json:"budget"`
}

type Itinerary struct {
	ContractVersion int `json:"contractVersion"`
	Rates           struct {
		JpyToKrw float64 `json:"jpyToKrw"`
		JpyToIdr float64 `json:"jpyToIdr"`
	} `json:"rates"`
	BudgetRules struct {
		HematBelowJpy int `json:"hematBelowJpy"`
		BorosAboveJpy int `json:"borosAboveJpy"`
	} `json:"budgetRules"`
	Days []ItineraryDay `json:"days"`
}

func (it Itinerary) status(totalJpy int) string {
	switch {
	case totalJpy < it.BudgetRules.HematBelowJpy:
		return "hemat"
	case totalJpy > it.BudgetRules.BorosAboveJpy:
		return "boros"
	default:
		return "normal"
	}
}

func (it Itinerary) summary() map[string]any {
	total, hemat, normal, boros := 0, 0, 0, 0
	for _, d := range it.Days {
		total += d.Budget.TotalJpy
		switch it.status(d.Budget.TotalJpy) {
		case "hemat":
			hemat++
		case "boros":
			boros++
		default:
			normal++
		}
	}
	return map[string]any{
		"days": len(it.Days), "totalJpy": total,
		"hemat": hemat, "normal": normal, "boros": boros,
		"krw": int64(float64(total)*it.Rates.JpyToKrw + 0.5),
		"idr": int64(float64(total)*it.Rates.JpyToIdr + 0.5),
	}
}

func (it Itinerary) canonicalLine() string {
	s := it.summary()
	return fmt.Sprintf("TOTAL_JPY=%d HEMAT=%d NORMAL=%d BOROS=%d KRW=%d IDR=%d",
		s["totalJpy"], s["hemat"], s["normal"], s["boros"], s["krw"], s["idr"])
}

func main() {
	raw, err := os.ReadFile("../shared/itinerary.json")
	if err != nil {
		log.Fatal(err)
	}
	var it Itinerary
	if err := json.Unmarshal(raw, &it); err != nil {
		log.Fatal(err)
	}
	if len(os.Args) > 1 && os.Args[1] == "--summary" {
		for _, d := range it.Days {
			fmt.Printf("Hari %d · %s · %s · ¥%d [%s]\n",
				d.Day, d.Date, d.City, d.Budget.TotalJpy, it.status(d.Budget.TotalJpy))
		}
		fmt.Println(it.canonicalLine())
		return
	}
	port := "8767"
	if len(os.Args) > 1 {
		port = os.Args[1]
	}
	writeJSON := func(w http.ResponseWriter, v any) {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		_ = json.NewEncoder(w).Encode(v)
	}
	http.HandleFunc("/summary", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, it.summary())
	})
	http.HandleFunc("/days", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, it.Days)
	})
	http.HandleFunc("/convert", func(w http.ResponseWriter, r *http.Request) {
		jpy, err := strconv.ParseFloat(r.URL.Query().Get("jpy"), 64)
		if err != nil {
			http.Error(w, `{"error":"parameter jpy wajib berupa angka"}`, http.StatusBadRequest)
			return
		}
		writeJSON(w, map[string]any{
			"jpy": jpy,
			"krw": int64(jpy*it.Rates.JpyToKrw + 0.5),
			"idr": int64(jpy*it.Rates.JpyToIdr + 0.5),
		})
	})
	log.Printf("Japan Travel Go microservice di http://127.0.0.1:%s/summary", port)
	log.Fatal(http.ListenAndServe("127.0.0.1:"+port, nil))
}
