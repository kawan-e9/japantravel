/* Japan Winter Guide — jembatan Google Drive
   Pasang: script.google.com → proyek baru → tempel file ini →
   ganti TOKEN di bawah → Deploy → Web app → Execute as: Me,
   Who has access: Anyone → salin URL …/exec ke aplikasi. */
const TOKEN = "GANTI_DENGAN_TOKEN_RAHASIA_BUATANMU";
const FILE_NAME = "japan-winter-guide-sync.json";

function file_() {
  const it = DriveApp.getFilesByName(FILE_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFile(FILE_NAME, "{}", "application/json");
}
function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
function doGet(e) {
  if (!e.parameter || e.parameter.token !== TOKEN) return out_({ok:false,error:"Token salah"});
  try { return out_({ok:true, data: JSON.parse(file_().getBlob().getDataAsString() || "{}")}); }
  catch (err) { return out_({ok:false, error:String(err)}); }
}
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.token !== TOKEN) return out_({ok:false,error:"Token salah"});
    file_().setContent(JSON.stringify(body.data));
    return out_({ok:true, savedAt:new Date().toISOString()});
  } catch (err) { return out_({ok:false, error:String(err)}); }
}
