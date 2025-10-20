// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    // Tampilkan disclaimer pertama kali
    if (!localStorage.getItem('disclaimerSeen')) {
        document.getElementById('disclaimer-popup').style.display = 'flex';
        localStorage.setItem('disclaimerSeen', 'true');
    }
    
    // Load tema
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggle(savedTheme);
    
    console.log('PCOS To Wellness loaded!');
});

// Fungsi disclaimer
function closeDisclaimer() {
    document.getElementById('disclaimer-popup').style.display = 'none';
}

// Fungsi tema gelap
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeToggle(newTheme);
}

function updateThemeToggle(theme) {
    const button = document.getElementById('theme-toggle');
    if (button) button.textContent = theme === 'dark' ? '☀️ Tema Terang' : '🌙 Tema Gelap';
}

// Fungsi clear data lokal
function clearAllData() {
    if (confirm('Hapus semua data lokal (profil, log pelacakan)?')) {
        localStorage.clear();
        alert('Data dihapus!');
        location.reload();
    }
}

// Fungsi untuk diet (diperluas)
function generateDiet() {
    const usia = parseInt(document.getElementById('usia').value);
    const berat = parseFloat(document.getElementById('berat').value);
    const tinggi = parseFloat(document.getElementById('tinggi').value);
    const aktivitas = document.getElementById('aktivitas').value;
    const preferensi = document.getElementById('preferensi').value;

    if (!usia || !berat || !tinggi) {
        alert('Isi semua field wajib!');
        return;
    }

    const bmi = berat / Math.pow(tinggi / 100, 2);
    let statusBMI = bmi < 18.5 ? 'Kurang' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Lebih' : 'Obesitas';
    let bmr = 655 + (9.6 * berat) + (1.8 * tinggi) - (4.7 * usia);
    let kaloriHarian = aktivitas === 'Sedentari' ? bmr * 1.2 : aktivitas === 'Aktif' ? bmr * 1.55 : bmr * 1.9;

    let tips = '';
    if (preferensi === 'Nabati') tips = 'Fokus tempe, tahu, kacang hijau.';
    else if (preferensi === 'Ikan') tips = 'Tambah ikan tongkol atau salmon untuk omega-3.';

    document.getElementById('rekomendasi').innerHTML = `
        <h3>Rekomendasi Personal untuk Anda:</h3>
        <p><strong>BMI:</strong> ${bmi.toFixed(2)} (${statusBMI})</p>
        <p><strong>Kalori Harian:</strong> ${Math.round(kaloriHarian)} kcal. Kurangi 500 kcal jika ingin turun berat.</p>
        <p><strong>Diet PCOS:</strong> Rendah karbo (nasi merah <100g/hari), tinggi serat (sayur 300g/hari), protein 1.2g/kg BB. ${tips}</p>
        <p><strong>Menu Harian Contoh:</strong></p>
        <ul>
            <li>Sarapan: Smoothie pepaya + yogurt (200 kcal)</li>
            <li>Makan Siang: Tempe goreng + sayur bayam + quinoa (400 kcal)</li>
            <li>Camilan: Kacang almond (150 kcal)</li>
            <li>Makan Malam: Ikan bakar + kangkung (300 kcal)</li>
        </ul>
        <p>Gaya Hidup: Olahraga 150 menit/minggu (jalan kaki, yoga).</p>
    `;

    const profil = { usia, berat, tinggi, aktivitas, preferensi, bmi, tanggal: new Date().toLocaleDateString() };
    let profiles = JSON.parse(localStorage.getItem('profiles') || '[]');
    profiles.push(profil);
    localStorage.setItem('profiles', JSON.stringify(profiles));
}

// Fungsi quiz edukasi (diperluas dengan 10 pertanyaan)
const quizData = [
    { question: "Apa penyebab utama PCOS?", options: ["Gangguan hormonal ovarium", "Infeksi virus", "Kurang tidur saja", "Stres kerja"], correct: 0, feedback: "Benar! PCOS disebabkan ketidakseimbangan hormon." },
    { question: "Diet apa yang direkomendasikan untuk PCOS?", options: ["Tinggi karbo sederhana", "Rendah indeks glikemik (GI)", "Hanya buah", "Fast food"], correct: 1, feedback: "Benar! Rendah GI membantu kontrol insulin." },
    { question: "Apakah olahraga membantu PCOS?", options: ["Tidak perlu", "Ya, 150 menit/minggu", "Hanya gym berat", "Malah buruk"], correct: 1, feedback: "Benar! Olahraga kurangi gejala seperti obesitas." },
    { question: "Makanan lokal apa yang baik untuk PCOS?", options: ["Gorengan", "Tempe & tahu", "Mie instan", "Es krim"], correct: 1, feedback: "Benar! Tempe kaya protein nabati." },
    { question: "Gejala PCOS termasuk?", options: ["Haid teratur", "Jerawat & rambut berlebih", "Tidak ada", "Sakit gigi"], correct: 1, feedback: "Benar! Gejala: haid tidak teratur, jerawat." },
    { question: "Apa yang harus dihindari?", options: ["Sayur hijau", "Gula tinggi", "Protein", "Air"], correct: 1, feedback: "Benar! Gula tinggi tingkatkan insulin." },
    { question: "Olahraga apa yang cocok?", options: ["Lari maraton", "Yoga ringan", "Angkat beban berat", "Tidak olahraga"], correct: 1, feedback: "Benar! Yoga bantu relaksasi." },
    { question: "Kalori harian wanita PCOS?", options: ["1000 kcal", "1500-2000 kcal", "3000 kcal", "5000 kcal"], correct: 1, feedback: "Benar! Sesuai BMI dan aktivitas." },
    { question: "Makanan anti-inflamasi?", options: ["Ikan berlemak", "Junk food", "Minuman manis", "Gorengan"], correct: 0, feedback: "Benar! Ikan omega-3 anti-inflamasi." },
    { question: "Konsultasi siapa untuk PCOS?", options: ["Dokter umum", "Dokter spesialis endokrin", "Apoteker", "Tidak perlu"], correct: 1, feedback: "Benar! Dokter endokrin untuk diagnosis." }
];

let currentQuizIndex = 0;
let quizScore = 0;
let userAnswers = [];

function startQuiz() {
    currentQuizIndex = 0;
    quizScore = 0;
    userAnswers = [];
    document.getElementById('quiz-section').style.display = 'block';
    document.getElementById('result-section').style.display = 'none';
    loadQuestion();
}

function loadQuestion() {
    const q = quizData[currentQuizIndex];
    const container = document.getElementById('question-container');
    container.innerHTML = `
        <h3>Pertanyaan ${currentQuizIndex + 1}/10: ${q.question}</h3>
        ${q.options.map((opt, i) => `<label><input type="radio" name="quiz-opt" value="${i}" onchange="selectOption(${i})"> ${opt}</label>`).join('<br>')}
    `;
    document.getElementById('next-btn').disabled = true;
    document.getElementById('submit-btn').style.display = currentQuizIndex === 9 ? 'inline' : 'none';
}

function selectOption(selected) {
    document.getElementById('next-btn').disabled = false;
    userAnswers[currentQuizIndex] = selected;
}

function nextQuestion() {
    const selected = userAnswers[currentQuizIndex];
    if (selected == quizData[currentQuizIndex].correct) quizScore++;
    currentQuizIndex++;
    if (currentQuizIndex < quizData.length) loadQuestion();
}

function submitQuiz() {
    nextQuestion();
    const percentage = (quizScore / quizData.length) * 100;
    document.getElementById('result-section').style.display = 'block';
    document.getElementById('quiz-section').style.display = 'none';
    document.getElementById('result-score').textContent = `Skor: ${quizScore}/10 (${percentage.toFixed(0)}%)`;
    document.getElementById('result-title').textContent = percentage