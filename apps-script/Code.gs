// Pesan Titik: penyimpanan di Google Drive.
// File yang diterima sudah dienkripsi oleh aplikasi; script ini hanya menyimpan dan mengirimnya kembali.

var FOLDER_NAME = 'PesanTitik';
var MAX_FILE = 3 * 1024 * 1024;     // maks. per file: 3 MB
var MAX_TOTAL = 500 * 1024 * 1024;  // maks. isi folder: 500 MB
var MAX_PER_DAY = 200;              // maks. file baru per hari

// Jalankan sekali dari editor untuk memberi izin Drive.
function setup() {
  Logger.log('Folder siap: ' + getFolder_().getUrl());
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var req = JSON.parse(e.postData.contents);
    if (!validId_(req.id) || typeof req.data !== 'string') return reply_({ok: false, error: 'Permintaan tidak valid'});
    if (req.data.length > Math.ceil(MAX_FILE / 3) * 4) return reply_({ok: false, error: 'File terlalu besar'});
    var bytes = Utilities.base64Decode(req.data);
    if (bytes.length > MAX_FILE) return reply_({ok: false, error: 'File terlalu besar'});

    lock.waitLock(30000);
    var folder = getFolder_();
    var name = req.id + '.bin';
    if (folder.getFilesByName(name).hasNext()) return reply_({ok: false, error: 'ID sudah dipakai'});

    var props = PropertiesService.getScriptProperties();
    var today = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');
    var count = props.getProperty('DAY') === today ? Number(props.getProperty('COUNT')) : 0;
    if (count >= MAX_PER_DAY) return reply_({ok: false, error: 'Batas unggah harian tercapai'});

    var total = Number(props.getProperty('TOTAL') || 0);
    if (total + bytes.length > MAX_TOTAL) total = folderSize_(folder); // hitung ulang jika ada file yang sudah dihapus
    if (total + bytes.length > MAX_TOTAL) return reply_({ok: false, error: 'Penyimpanan penuh'});

    folder.createFile(Utilities.newBlob(bytes, 'application/octet-stream', name));
    props.setProperties({DAY: today, COUNT: String(count + 1), TOTAL: String(total + bytes.length)});
    return reply_({ok: true});
  } catch (err) {
    console.error(err);
    return reply_({ok: false, error: 'Gagal menyimpan'});
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function doGet(e) {
  try {
    var id = e.parameter.id;
    if (!validId_(id)) return reply_({ok: false, error: 'ID tidak valid'});
    var files = getFolder_().getFilesByName(id + '.bin');
    if (!files.hasNext()) return reply_({ok: false, error: 'File tidak ditemukan'});
    return reply_({ok: true, data: Utilities.base64Encode(files.next().getBlob().getBytes())});
  } catch (err) {
    console.error(err);
    return reply_({ok: false, error: 'Gagal membaca'});
  }
}

function validId_(id) {
  return typeof id === 'string' && /^[0-9a-f]{32}$/.test(id);
}

function getFolder_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('FOLDER_ID');
  if (id) {
    try {
      var found = DriveApp.getFolderById(id);
      if (!found.isTrashed()) return found;
    } catch (err) {}
  }
  var folder = DriveApp.createFolder(FOLDER_NAME);
  props.setProperties({FOLDER_ID: folder.getId(), TOTAL: '0'});
  return folder;
}

function folderSize_(folder) {
  var files = folder.getFiles(), total = 0;
  while (files.hasNext()) total += files.next().getSize();
  return total;
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
