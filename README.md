# Mantam Message (Pesan Titik)

Kirim pesan yang baru bisa dibuka ketika penerima berada di lokasi tertentu.

## Cara pakai
1. Tulis pesan.
2. Pilih titik: tempel link/koordinat Google Maps, cari tempat, atau ketuk peta.
3. Buat link lalu kirim lewat WhatsApp.
4. Penerima membuka link, mengizinkan akses lokasi, lalu mendatangi titiknya.

## Fitur
- Waktu buka: pesan baru terbuka setelah tanggal/jam tertentu.
- Misi berantai: sampai 5 titik berurutan.
- Foto dan rekaman suara rahasia.
- QR code link pesan.

## Catatan
- Butuh HTTPS (misalnya GitHub Pages).
- Untuk kejutan/permainan, bukan untuk rahasia penting: GPS dan jam HP bisa diakali, dan orang yang paham teknis bisa membuka isi dari link.
- Foto, suara, dan pesan panjang disimpan terenkripsi (AES-GCM) di Supabase Storage, bucket `pesan-titik`; kuncinya ada di link. Siapa pun bisa mengunggah ke bucket ini, dan file tidak terhapus otomatis.

Developed by iqbalmantam
