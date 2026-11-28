# Mantam Message (Pesan Titik)

Kirim pesan yang baru bisa dibuka ketika penerima berada di lokasi tertentu.

## Cara pakai
1. Tulis pesan.
2. Pilih titik: tempel link/koordinat Google Maps, cari tempat, atau ketuk peta.
3. Buat link lalu kirim lewat WhatsApp. Form dibagi tiga langkah: Pesan, Lokasi, Kirim.
4. Penerima membuka link, mengizinkan akses lokasi, lalu mendatangi titiknya.

## Fitur
- Waktu buka: pesan baru terbuka setelah tanggal/jam tertentu.
- Misi berantai: sampai 5 titik berurutan.
- Foto dan rekaman suara rahasia.
- QR code link pesan.

## Catatan
- Butuh HTTPS (misalnya GitHub Pages).
- Untuk kejutan/permainan, bukan untuk rahasia penting: GPS dan jam HP bisa diakali, dan orang yang paham teknis bisa membuka isi dari link.
- Foto, suara, dan pesan panjang disimpan terenkripsi (AES-GCM) di Google Drive; kuncinya ada di link. Siapa pun yang mengetahui alamat penyimpanan bisa mengunggah, dan file tidak terhapus otomatis.

## Memasang penyimpanan Google Drive
1. Buka https://script.google.com lalu **New project**.
2. Ganti isi `Code.gs` dengan isi [`apps-script/Code.gs`](apps-script/Code.gs), lalu simpan.
3. Pilih fungsi `setup`, tekan **Run**, dan berikan izin.
4. **Deploy** → **New deployment** → jenis **Web app**. Execute as: **Me**. Who has access: **Anyone**.
5. Salin URL yang berakhiran `/exec` ke `DRIVE_URL` di `index.html`.

Jika kode diubah: **Deploy** → **Manage deployments** → edit → **New version**, agar URL tetap sama. Jangan menghapus deployment, karena link pesan lama bergantung padanya.

Developed by iqbalmantam
