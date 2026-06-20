import React, { useState, useEffect } from "react";

// 1. DATA KOORDINAT WILAYAH SULAWESI TENGGARA
const wilayahSultra = [
  { nama: "Kota Kendari", lat: -3.9722, lon: 122.5149 },
  { nama: "Kota Baubau", lat: -5.4633, lon: 122.6141 },
  { nama: "Kab. Kolaka", lat: -4.0572, lon: 121.6067 },
  { nama: "Kab. Konawe", lat: -3.8741, lon: 122.0526 },
  { nama: "Kab. Muna", lat: -4.9664, lon: 122.7196 },
  { nama: "Kab. Buton", lat: -5.1504, lon: 122.8443 },
  { nama: "Kab. Wakatobi", lat: -5.3333, lon: 123.5833 },
  { nama: "Kab. Bombana", lat: -4.6222, lon: 121.8153 },
  { nama: "Kab. Kolaka Utara", lat: -3.2257, lon: 121.0361 },
  { nama: "Kab. Konawe Selatan", lat: -4.2819, lon: 122.4011 },
  { nama: "Kab. Konawe Utara", lat: -3.4213, lon: 122.1815 },
  { nama: "Kab. Buton Utara", lat: -4.8326, lon: 122.9902 },
  { nama: "Kab. Kolaka Timur", lat: -4.1121, lon: 121.9056 },
  { nama: "Kab. Konawe Kepulauan", lat: -4.0167, lon: 123.0167 },
  { nama: "Kab. Muna Barat", lat: -4.8529, lon: 122.4542 },
  { nama: "Kab. Buton Tengah", lat: -5.2952, lon: 122.4339 },
  { nama: "Kab. Buton Selatan", lat: -5.6175, lon: 122.6715 }
];

// 2. DATA GAMBAR UNTUK JUMBOTRON (Slide Lanskap Sultra)
const gambarJumbotron = [
  { url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80", ket: "Keindahan Bawah Laut Wakatobi, Sultra" },
  { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", ket: "Gugusan Pulau Karst Labengki (Mini Raja Ampat), Konawe Utara" },
  { url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80", ket: "Pesona Pantai Pasir Putih di Buton" }
];

function getWeatherDesc(code) {
  const weatherMap = {
    0: "Cerah", 1: "Utamanya Cerah", 2: "Berawan Sebagian", 3: "Berawan",
    45: "Kabut", 48: "Kabut Rime", 51: "Gerimis Ringan", 53: "Gerimis Sedang",
    55: "Gerimis Padat", 61: "Hujan Ringan", 63: "Hujan Sedang", 65: "Hujan Lebat",
    80: "Hujan Pancar Ringan", 81: "Hujan Pancar Sedang", 95: "Badai Petir"
  };
  return weatherMap[code] || "Cuaca Tidak Diketahui";
}

// --- KOMPONEN JUMBOTRON SLIDE SLIDER ---
function Jumbotron() {
  const [indexGambar, setIndexGambar] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndexGambar((prevIndex) => (prevIndex + 1) % gambarJumbotron.length);
    }, 5000); // Gambar berganti otomatis setiap 5 detik
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      position: "relative",
      height: "360px",
      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.65)), url(${gambarJumbotron[indexGambar].url})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      color: "#fff",
      textAlign: "center",
      padding: "0 20px",
      transition: "background-image 1s ease-in-out", // Efek transisi halus saat slide ganti
      marginBottom: "40px",
      borderRadius: "0 0 24px 24px",
      boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ fontSize: "2.5rem", fontWeight: "800", margin: "0 0 10px 0", textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
        Jelajahi Sulawesi Tenggara
      </h2>
      <p style={{ fontSize: "1.1rem", maxWidth: "600px", margin: "0 0 20px 0", opacity: 0.9, textShadow: "1px 1px 2px rgba(0,0,0,0.5)" }}>
        Pantau prakiraan cuaca real-time esok hari untuk seluruh Kabupaten dan Kota di Bumi Anoa.
      </p>
      <span style={{ fontSize: "0.8rem", backgroundColor: "rgba(255,255,255,0.2)", padding: "4px 12px", borderRadius: "20px", backdropFilter: "blur(5px)" }}>
        📍 Lokasi foto: {gambarJumbotron[indexGambar].ket}
      </span>
    </div>
  );
}

// --- KOMPONEN KARTU CUACA (PREDIKSI BESOK) ---
function WeatherCard({ wilayah, onOpenModal }) {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${wilayah.lat}&longitude=${wilayah.lon}&daily=weathercode,temperature_2m_max,windspeed_10m_max,relative_humidity_2m_max&timezone=Asia%2FMakassar`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.daily) {
          setWeatherData({
            suhu: data.daily.temperature_2m_max[1],
            kodeCuaca: data.daily.weathercode[1],
            angin: data.daily.windspeed_10m_max[1],
            kelembapan: data.daily.relative_humidity_2m_max[1]
          });
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [wilayah]);

  if (loading) {
    return (
      <div style={{ padding: "24px", background: "#071a23", borderRadius: "16px", border: "1px solid #311c1c", color: "#94a3b8", textAlign: "center", minHeight: "180px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        Memuat {wilayah.nama}...
      </div>
    );
  }

  if (!weatherData) return null;

  return (
    <div style={{ background: "#fff", padding: "24px", borderRadius: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", border: "1px solid #f1f5f9", display: "flex", flexDirection: "column", justifyContent: "space-between", transition: "transform 0.2s" }}>
      <div>
        <h3 style={{ margin: "0 0 6px 0", color: "#0f172a", fontSize: "1.15rem", fontWeight: "700" }}>{wilayah.nama}</h3>
        <p style={{ margin: "0 0 20px 0", color: "#2563eb", fontSize: "0.75rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.05em" }}>Besok</p>
        
        <div style={{ display: "flex", justifyContent: "between", alignItems: "center", marginBottom: "20px" }}>
          <div>
            <p style={{ margin: 0, fontSize: "2.5rem", fontWeight: "800", color: "#1e293b" }}>{Math.round(weatherData.suhu)}°C</p>
            <p style={{ margin: "4px 0 0 0", fontSize: "0.875rem", color: "#64748b", fontWeight: "600" }}>
              {getWeatherDesc(weatherData.kodeCuaca)}
            </p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", borderTop: "1px solid #f1f5f9", paddingTop: "16px", fontSize: "0.85rem", color: "#475569" }}>
          <div>
            <span style={{ display: "block", color: "#94a3b8", fontSize: "0.75rem", marginBottom: "2px" }}>Angin Maks</span>
            <span style={{ fontWeight: "600", color: "#334155" }}>{weatherData.angin} km/h</span>
          </div>
          <div>
            <span style={{ display: "block", color: "#94a3b8", fontSize: "0.75rem", marginBottom: "2px" }}>Kelembapan</span>
            <span style={{ fontWeight: "600", color: "#334155" }}>{weatherData.kelembapan}%</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onOpenModal(wilayah)}
        style={{ marginTop: "24px", width: "100%", background: "#f0f6ff", color: "#2563eb", border: "none", padding: "12px 10px", borderRadius: "10px", fontWeight: "600", fontSize: "0.85rem", cursor: "pointer", transition: "background 0.2s" }}
      >
        Info Cuaca 2 Hari Lalu
      </button>
    </div>
  );
}

// --- KOMPONEN MODAL (RIWAYAT 2 HARI LALU) ---
function WeatherModal({ wilayah, onClose }) {
  const [historyData, setHistoryData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tanggalTarget = new Date();
    tanggalTarget.setDate(tanggalTarget.getDate() - 2);
    const formatTanggal = tanggalTarget.toISOString().split("T")[0];

    fetch(`https://archive-api.open-meteo.com/v1/archive?latitude=${wilayah.lat}&longitude=${wilayah.lon}&start_date=${formatTanggal}&end_date=${formatTanggal}&daily=weathercode,temperature_2m_max,windspeed_10m_max,relative_humidity_2m_max&timezone=Asia%2FMakassar`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.daily) {
          setHistoryData({
            suhu: data.daily.temperature_2m_max[0],
            kodeCuaca: data.daily.weathercode[0],
            angin: data.daily.windspeed_10m_max[0],
            kelembapan: data.daily.relative_humidity_2m_max[0],
            tanggal: formatTanggal
          });
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [wilayah]);

  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(15, 23, 42, 0.6)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", zIndex: 1000 }}>
      <div style={{ background: "#fff", borderRadius: "20px", maxWidth: "400px", width: "100%", padding: "28px", position: "relative", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)" }}>
        <button onClick={onClose} style={{ position: "absolute", top: "20px", right: "20px", background: "none", border: "none", color: "#94a3b8", fontSize: "28px", cursor: "pointer", lineHeight: "1" }}>&times;</button>
        <h3 style={{ margin: "0 0 4px 0", fontSize: "1.3rem", fontWeight: "700", color: "#0f172a" }}>{wilayah.nama}</h3>
        <p style={{ margin: "0 0 20px 0", fontSize: "0.8rem", color: "#ea580c", fontWeight: "600" }}>
          Riwayat Tanggal: {historyData ? historyData.tanggal : "..."}
        </p>

        {loading ? (
          <div style={{ padding: "40px 0", textAlign: "center", color: "#64748b" }}>Membuka arsip BMKG global...</div>
        ) : historyData ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ background: "#fff7ed", padding: "20px", borderRadius: "14px", border: "1px solid #ffedd5", textAlign: "center" }}>
              <p style={{ margin: 0, fontSize: "2.75rem", fontWeight: "950", color: "#c2410c" }}>{Math.round(historyData.suhu)}°C</p>
              <p style={{ margin: "6px 0 0 0", fontSize: "0.9rem", color: "#9a3412", fontWeight: "600" }}>
                {getWeatherDesc(historyData.kodeCuaca)}
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              <div style={{ background: "#f8fafc", padding: "14px", borderRadius: "12px", border: "1px solid #f1f5f9" }}>
                <span style={{ fontSize: "0.75rem", color: "#94a3b8", display: "block", marginBottom: "4px" }}>Kecepatan Angin</span>
                <span style={{ fontSize: "1rem", fontWeight: "700", color: "#334155" }}>{historyData.angin} km/h</span>
              </div>
              <div style={{ background: "#f8fafc", padding: "14px", borderRadius: "12px", border: "1px solid #f1f5f9" }}>
                <span style={{ fontSize: "0.75rem", color: "#94a3b8", display: "block", marginBottom: "4px" }}>Kelembapan</span>
                <span style={{ fontSize: "1rem", fontWeight: "700", color: "#334155" }}>{historyData.kelembapan}%</span>
              </div>
            </div>
          </div>
        ) : (
          <p style={{ color: "#ef4444", textAlign: "center" }}>Gagal memuat data.</p>
        )}
      </div>
    </div>
  );
}

// --- JENDELA UTAMA (APP) ---
export default function App() {
  const [selectedWilayah, setSelectedWilayah] = useState(null);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc", color: "#334155", fontFamily: "system-ui, -apple-system, sans-serif", margin: 0 }}>
      {/* 1. JUMBOTRON SLIDER */}
      <Jumbotron />

      {/* 2. GRID LAYOUT KARTU CUACA (4 KOLOM DI LAYAR BESAR) */}
      <main style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 20px 40px 20px" }}>
        <div style={{ 
          display: "grid", 
          // Grid CSS di bawah otomatis membagi rata menjadi maksimal 4 kolom seimbang 
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", 
          gap: "24px" 
        }}>
          {wilayahSultra.map((wilayah) => (
            <WeatherCard
              key={wilayah.nama}
              wilayah={wilayah}
              onOpenModal={(wil) => setSelectedWilayah(wil)}
            />
          ))}
        </div>
      </main>
      
      {/* 3. TAMPILAN POP-UP MODAL HISTORI */}
      {selectedWilayah && (
        <WeatherModal 
          wilayah={selectedWilayah} 
          onClose={() => setSelectedWilayah(null)} 
        />
      )}
    </div>
  );
}