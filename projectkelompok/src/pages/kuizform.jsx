import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./css/kuizform.css";
const user = JSON.parse(localStorage.getItem("user"));


function QuizForm() {
  const [answers, setAnswers] = useState({});
  const [nama, setNama] = useState("");
  const [umur, setUmur] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [latestResult, setLatestResult] = useState(null); 
  const navigate = useNavigate();

  const answerMapping = {
    4: "selalu",
    3: "sering",
    2: "kadang kadang",
    1: "tidak pernah",
  };

  const questions = [
    "Apakah Anda selalu memantau stimulasi tumbuh kembang anak?",
    "Seberapa sering Anda memberi kesempatan anak bermain dan bereksplorasi setiap hari?",
    "Apakah Anda mengajak anak melakukan aktivitas motorik kasar (lari, lompat, memanjat)?",
    "Apakah Anda memahami bahwa stimulasi harus dilakukan secara rutin dan berkelanjutan?",
    "Anggota keluarga saya ikut serta dalam memberikan stimulasi pada anak?",
    "Apa hambatan utama Anda dalam memberikan stimulasi (waktu, pengetahuan, fasilitas, motivasi)?",
    "Apakah Anda menyesuaikan stimulasi dengan usia dan kemampuan anak?",
    "Apakah Anda pernah mengikuti pelatihan atau penyuluhan tentang stimulasi tumbuh kembang anak?",
    "Seberapa sering memantau perkembangan motorik anak secara berkala?",
    "Apakah Anda berkomitmen menjadikan stimulasi tumbuh kembang bagian dari rutinitas harian?",
  ];

  const handleChange = (index, value) => {
    setAnswers({
      ...answers,
      [index]: value,
    });
  };

  // ============= SUBMIT FORM =============
  const handleSubmit = async (e) => {
    e.preventDefault();

    const answerTextList = Object.values(answers).map(
      (v) => answerMapping[v]
    );

    await sendToAPI(answerTextList);
    await getLatestResult(); // 🔥 Ambil hasil terbaru dari backend

    setSubmitted(true);
  };

  // ============= POST KE BACKEND =============
  const sendToAPI = async (answerValues) => {
    try {
      const response = await fetch("http://127.0.0.1:5000/api/questionnaire/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,        
          nama: user.nama,         
          nama_anak: nama,         
          umur_anak: umur,         
          jawaban: answerValues,
        }),
      });

      if (!response.ok) throw new Error("Gagal mengirim data ke server");

      console.log("Berhasil mengirim ke backend");
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  // ============= GET LAST RESULT =============
  const getLatestResult = async () => {
  try {
    const response = await fetch(
      `http://127.0.0.1:5000/api/questionnaire/latest?user_id=${user.id}`
    );

    if (!response.ok) throw new Error("Gagal mengambil hasil terbaru");

    const data = await response.json();
    setLatestResult(data);
  } catch (error) {
    console.error("Fetch error:", error);
  }
};

  return (
    <div className="quiz-container">
      <h2 className="quiz-title">Kuis Tahapan Tumbuh Kembang Anak</h2>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="quiz-form">

          {/* === PERTANYAAN === */}
          {questions.map((q, index) => (
            <div className="question-card" key={index}>
              <p className="question-text">{index + 1}. {q}</p>

              <div className="options">
                <label>
                  <input type="radio" name={`q${index}`} value="4"
                    onChange={(e) => handleChange(index, e.target.value)}
                    required /> Selalu
                </label>

                <label>
                  <input type="radio" name={`q${index}`} value="3"
                    onChange={(e) => handleChange(index, e.target.value)} /> Sering
                </label>

                <label>
                  <input type="radio" name={`q${index}`} value="2"
                    onChange={(e) => handleChange(index, e.target.value)} /> Kadang-kadang
                </label>

                <label>
                  <input type="radio" name={`q${index}`} value="1"
                    onChange={(e) => handleChange(index, e.target.value)} /> Tidak Pernah
                </label>
              </div>
            </div>
          ))}

          <div className="button-row">
            <button type="submit" className="main-btn">Lihat Hasil</button>
            <button type="button" className="main-btn" onClick={() => navigate("/kuiz")}>
              ← Kembali KeKuis
            </button>
          </div>

        </form>
      ) : (

      // =================== HASIL KUIS ===================
      latestResult && (
        <div className="result-section">
          <h3>Hasil Kuis Anda</h3>

          <p><strong>Nama Orang Tua:</strong> {latestResult.username}</p>
          <p><strong>Nama Anak:</strong> {latestResult.nama_anak}</p>
          <p><strong>Total Skor:</strong> {latestResult.total_skor}</p>
          <p><strong>Kategori:</strong> {latestResult.kategori}</p>

          <button
            className="main-btn"
            onClick={() => {
              setAnswers({});
              setLatestResult(null);
              setSubmitted(false);
            }}
          >
            Ulangi Kuis
          </button>

          <button className="main-btn" onClick={() => navigate("/kuiz")}>
            ← Kembali KeKuis
          </button>
        </div>
      )
      )}
    </div>
  );
}

export default QuizForm;
