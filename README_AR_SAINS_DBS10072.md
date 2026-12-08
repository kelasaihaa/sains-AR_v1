# ELEMEN REALITI TERIMBUH (WebAR) — BUKU SAINS KEJURUTERAAN (DBS10072)
## Suite Lengkap 6 Topik Interaktif 3D & WebAR (Marker Barcode ID 1 – 6)

Folder ini dibangunkan secara berasingan tanpa mengusik sebarang fail asal di dalam `EBOOK_sains_DBS10072/`.

---

## 1. Senarai 6 Topik & Marker ID

| ID Marker | Topik Buku | Simulasi Interaktif 3D & Fizik | Fail Kad Canva Siap QR |
| :---: | :--- | :--- | :--- |
| **ID 1** | **Topik 1:** Pengukuran | Tolok Skru Mikrometer (ketepatan 0.01 mm) | `Kad_Marker_Topik1_Mikrometer_SIAP_QR.png` |
| **ID 2** | **Topik 2:** Kinematik | Jarak Brek Kereta & Graf Halaju-Masa (SUVAT) | `Kad_Marker_Topik2_Kinematik_SIAP_QR.png` |
| **ID 3** | **Topik 3:** Dinamik | Daya Normal Lif Bergerak (`R = m(g ± a)`) | `Kad_Marker_Topik3_Dinamik_Lif_SIAP_QR.png` |
| **ID 4** | **Topik 4:** Kerja, Tenaga & Kuasa | Keabadian Tenaga *Roller Coaster* (`mgh` ⇄ `½mv²`) | `Kad_Marker_Topik4_Tenaga_RollerCoaster_SIAP_QR.png` |
| **ID 5** | **Topik 5:** Cecair & Hidraulik | Jek Hidraulik Prinsip Pascal (`F2 = F1 × A2/A1`) | `Kad_Marker_Topik5_Pascal_Hidraulik_SIAP_QR.png` |
| **ID 6** | **Topik 6:** Haba & Suhu | Pemindahan Haba & Kalorimetri (`Q = mcΔθ`) | `Kad_Marker_Topik6_Haba_Kalorimetri_SIAP_QR.png` |

---

## 2. Aliran Penggunaan Pelajar (Imbas QR Sekali Sahaja!)

- **Pelajar hanya perlu imbas QR sekali** untuk membuka portal atau kamera WebAR (`ar_kamera.html`).
- **Satu kamera WebAR yang sama mengesan semua 6 marker (ID 1 hingga ID 6) secara automatik** tanpa perlu keluar masuk atau tukar pautan bagi setiap muka surat!
- Ciri kestabilan terbina: **Auto-Kekal (kunci skrin selepas kesan)**, **Auto-Sudut (meja rata atau buku tegak)**, **Pusing 360° (1 jari)**, dan **Cubit untuk Zoom (2 jari)**.

---

## 3. Struktur Fail Utama

```text
EBOOK_sains_DBS10072_AR/
├── index.html                        # Portal Pelajar (Mod 1 Kamera AR & Mod 2 Simulasi 3D)
├── ar_kamera.html                    # Kamera WebAR Tunggal (Mengesan Barcode ID 1–6)
├── simulasi_3d.html                  # Mod Simulasi 3D Tanpa Marker (?topik=1..6)
├── .nojekyll                          # Konfigurasi GitHub Pages
├── START_AR_SERVER.bat               # Lancar pelayan tempatan http://localhost:8080
├── js/
│   └── physics_scenes.js             # Enjin 3D & pengiraan fizik semua 6 topik (60fps)
├── libs/                             # Pustaka tempatan (A-Frame 1.5.0, AR.js 3.4.8, QRCode)
└── 01_MARKER_UNTUK_MASUK_BUKU/       # Set kad Canva siap QR & helaian cetakan PDF
    ├── Kad_Marker_Topik1_Mikrometer_SIAP_QR.png
    ├── Kad_Marker_Topik2_Kinematik_SIAP_QR.png
    ├── Kad_Marker_Topik3_Dinamik_Lif_SIAP_QR.png
    ├── Kad_Marker_Topik4_Tenaga_RollerCoaster_SIAP_QR.png
    ├── Kad_Marker_Topik5_Pascal_Hidraulik_SIAP_QR.png
    ├── Kad_Marker_Topik6_Haba_Kalorimetri_SIAP_QR.png
    ├── Semua_6_Marker_AR_DBS10072_Cetak.pdf
    ├── marker_3x3_hamming_id{1..6}_clean.png
    └── Penjana_QR_dan_Kad_Marker.html
```

---

## 4. Tip Penting Masuk ke Dalam Canva & Hosting GitHub Pages

1. **Jangan crop sempadan putih** (*quiet zone*) di sekeliling kotak hitam marker supaya enjin AR dapat mengesan keempat-empat bucu dengan pantas.
2. Apabila mengemas kini repositori GitHub Pages, muat naik fail web terkini sahaja (`index.html`, `ar_kamera.html`, `simulasi_3d.html`, `js/physics_scenes.js`, dan folder aset/libs/marker) — elakkan memuat naik PDF buku bersaiz > 25 MB atau fail sistem `desktop.ini`.

---

## 5. Kad Marker Sedia Cetak (300 dpi) — `02_KAD_MARKER_CETAK/`

Kad dalam folder ini menggantikan kad lama untuk tujuan **cetakan buku**. Kad lama hanya 660×340 px — apabila dicetak, kotak hitam marker menjadi **16.6 mm**, terlalu kecil untuk dikesan kamera telefon (AR.js memerlukan ±50 mm ke atas).

| Perkara | Nilai |
|---|---|
| Saiz kad | A5 melintang, 210 × 148 mm, **300 dpi** (2480 × 1748 px) |
| Saiz kotak hitam marker | **80 mm** (minimum disyorkan 50 mm) |
| Zon sunyi (quiet zone) | 15 mm putih di sekeliling marker |
| QR | 26 mm, menuju `https://kelasaihaa.github.io/omboh-ar/` |
| Fail | `Kad_Marker_Topik1..6_A5_300dpi.png` + `Semua_6_Kad_Marker_A5_300dpi.pdf` |

**Cara cetak:** pilih saiz A5, skala **100%** (jangan "fit to page"). Jangan potong sempadan putih.

**Penting:** URL di dalam QR ialah URL kekal. Jika repositori GitHub ditukar nama atau dihoskan semula, semua QR yang sudah dicetak akan rosak. Tetapkan domain/redirect kekal sebelum buku dihantar ke pencetak.
