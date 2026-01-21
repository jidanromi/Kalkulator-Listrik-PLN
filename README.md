# 🔌 Kalkulator Biaya Listrik PLN

Aplikasi web untuk menghitung estimasi biaya listrik bulanan berdasarkan penggunaan perangkat elektronik Anda. Data disimpan secara lokal menggunakan localStorage (JSON) tanpa memerlukan database.

## ✨ Fitur Utama

### 1. **Input Alat Elektronik**
- Tambahkan perangkat dengan detail: nama, daya (watt), jam penggunaan per hari, dan jumlah
- Edit dan hapus perangkat kapan saja
- Data tersimpan otomatis di browser

### 2. **Grafik Pemakaian Interaktif**
- Visualisasi konsumsi listrik per perangkat
- Grafik batang berwarna dengan tooltip informatif
- Update real-time setiap ada perubahan

### 3. **Estimasi Biaya Bulanan**
- Perhitungan berdasarkan tarif PLN terbaru (2026)
- Pilihan golongan tarif: 450VA, 900VA, 1300VA, 2200VA
- Tampilan biaya harian dan bulanan

### 4. **Tips Hemat Listrik**
- 8 tips praktis untuk menghemat listrik
- Informasi edukatif dengan ikon menarik
- Mudah dipahami dan diterapkan

## 🚀 Cara Menggunakan

### Langkah 1: Buka Aplikasi
1. Buka file `index.html` di browser (Chrome, Firefox, Edge, Safari)
2. Atau klik dua kali pada file `index.html`

### Langkah 2: Pilih Golongan Tarif
1. Pilih golongan tarif PLN Anda (default: 900VA)
2. Tarif akan otomatis tersimpan

### Langkah 3: Tambah Perangkat
1. Isi form "Tambah Perangkat Elektronik":
   - **Nama Perangkat**: Contoh: Kulkas, AC, TV
   - **Daya (Watt)**: Cek di label perangkat atau manual
   - **Jam/Hari**: Berapa jam perangkat digunakan per hari
   - **Jumlah**: Berapa banyak perangkat yang sama
2. Klik tombol "Tambah Perangkat"

### Langkah 4: Lihat Hasil
- **Daftar Perangkat**: Semua perangkat yang sudah ditambahkan
- **Estimasi Biaya**: Biaya harian dan bulanan
- **Grafik**: Visualisasi konsumsi per perangkat
- **Tips**: Cara menghemat listrik

### Langkah 5: Kelola Perangkat
- **Hapus perangkat**: Klik tombol merah (🗑️) di setiap perangkat
- **Hapus semua**: Klik tombol "Hapus Semua" di atas daftar

## 📊 Tarif PLN 2026

| Golongan | Daya      | Tarif per kWh |
|----------|-----------|---------------|
| R-1/TR   | 450 VA    | Rp 415        |
| R-1/TR   | 900 VA    | Rp 1.352      |
| R-1/TR   | 1.300 VA  | Rp 1.444      |
| R-1/TR   | 2.200 VA  | Rp 1.444      |

## 💾 Penyimpanan Data

- Data disimpan di **localStorage** browser
- Format: **JSON**
- Data tetap tersimpan meskipun browser ditutup
- Tidak memerlukan koneksi internet setelah pertama kali dibuka
- Data hanya tersimpan di browser yang digunakan

## 🎨 Teknologi

- **HTML5**: Struktur halaman
- **CSS3**: Styling modern dengan gradients dan animasi
- **JavaScript (ES6+)**: Logika aplikasi
- **Chart.js**: Grafik interaktif
- **localStorage**: Penyimpanan data JSON

## 📱 Responsive Design

Aplikasi dapat digunakan di:
- 💻 Desktop
- 📱 Tablet
- 📱 Mobile

## 🔧 Struktur File

```
Kalkulator Listrik PLN/
├── index.html      # Halaman utama
├── index.css       # Styling
├── app.js          # Logika aplikasi
└── README.md       # Dokumentasi
```

## 💡 Contoh Penggunaan

### Contoh 1: Rumah dengan AC
```
Perangkat: AC 1 PK
Daya: 900W
Jam/Hari: 8 jam
Jumlah: 1
Konsumsi: 7.2 kWh/hari
```

### Contoh 2: Kulkas
```
Perangkat: Kulkas 2 Pintu
Daya: 150W
Jam/Hari: 24 jam (selalu nyala)
Jumlah: 1
Konsumsi: 3.6 kWh/hari
```

### Contoh 3: Lampu LED
```
Perangkat: Lampu LED
Daya: 10W
Jam/Hari: 12 jam
Jumlah: 5
Konsumsi: 0.6 kWh/hari
```

## 🎯 Tips Menggunakan Aplikasi

1. **Cek Label Perangkat**: Lihat label di belakang/bawah perangkat untuk mengetahui daya (watt)
2. **Estimasi Jam Penggunaan**: Hitung rata-rata jam penggunaan per hari
3. **Update Berkala**: Perbarui data jika ada perubahan perangkat
4. **Bandingkan**: Lihat perangkat mana yang paling boros
5. **Terapkan Tips**: Ikuti tips hemat listrik yang disediakan

## 🌟 Fitur Unggulan

- ✅ **Tanpa Database**: Data tersimpan di browser
- ✅ **Offline Ready**: Bisa digunakan tanpa internet
- ✅ **Real-time Update**: Perhitungan otomatis
- ✅ **Modern UI**: Desain menarik dengan dark theme
- ✅ **Animasi Smooth**: Pengalaman pengguna yang menyenangkan
- ✅ **Responsive**: Bisa digunakan di semua perangkat

## 🔒 Privasi

- Data hanya tersimpan di browser Anda
- Tidak ada pengiriman data ke server
- Tidak ada tracking atau analytics
- 100% private dan aman

## 📞 Support

Jika ada pertanyaan atau masalah, silakan hubungi developer.

## 📝 Lisensi

Free to use - Dibuat dengan ❤️ untuk Indonesia

---

**Selamat Menghemat Listrik! ⚡💰**
