// =========================================================
// 1. KONFIGURASI SUPABASE (Ganti dengan Key Project Kamu)
// =========================================================
const SUPABASE_URL = "https://cntsodxkvnxgdibsalwf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNudHNvZHhrdm54Z2RpYnNhbHdmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE4MDExNzUsImV4cCI6MjA5NzM3NzE3NX0.S5xkdOh7x-AQnKXn46bs4X8IPqe33A9km589uWG2M4g";

// Inisialisasi client Supabase global
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);


// =========================================================
// 2. REGISTER SERVICE WORKER (PWA)
// =========================================================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js")
      .then(reg => console.log("PWA Ready!"))
      .catch(err => console.log("PWA Error: ", err));
  });
}


// =========================================================
// 3. LOGIKA LOGIN OTOMATIS BERDASARKAN CLASS DIAGRAM BARU
// =========================================================
async function login() {
  const userElement = document.getElementById("user");
  const passElement = document.getElementById("pass");
  const btnLogin = document.querySelector("button[onclick='login()']");

  if (!userElement || !passElement) {
    console.error("Elemen input tidak ditemukan!");
    return;
  }

  const namaInput = userElement.value.trim(); // Login menggunakan Nama Lengkap
  const passwordInput = passElement.value.trim();

  if (namaInput === "" || passwordInput === "") {
    alert("Nama Lengkap dan Password harus diisi ya!");
    return;
  }

  if (btnLogin) {
    btnLogin.innerText = "Memverifikasi...";
    btnLogin.disabled = true;
  }

  try {
    // MENYESUAIKAN TABEL BARU: 'users' dan kolom 'nama'
    const { data, error } = await _supabase
      .from('users')
      .select('id_user, nama, role')
      .eq('nama', namaInput)
      .eq('password', passwordInput)
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      alert("Login Gagal! Nama Lengkap atau Password salah.");
      if (btnLogin) {
        btnLogin.innerText = "Login";
        btnLogin.disabled = false;
      }
      return;
    }

    // Menyimpan session user yang login di browser
    localStorage.setItem("session_id_user", data.id_user);
    localStorage.setItem("session_nama", data.nama);
    localStorage.setItem("session_role", data.role);

    // Redirect otomatis sesuai role bentukan database barumu
    if (data.role === "coach") {
      window.location.href = "dashboard.html";
    } else if (data.role === "player") {
      window.location.href = "profile.html";
    }

  } catch (err) {
    console.error("Error database:", err.message);
    alert("Terjadi gangguan koneksi ke database.");
    if (btnLogin) {
      btnLogin.innerText = "Login";
      btnLogin.disabled = false;
    }
  }
}