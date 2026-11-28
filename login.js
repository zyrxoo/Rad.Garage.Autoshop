// 1. Fitur Tampilkan / Sembunyikan Password (Ikon Mata)
function togglePassword() {
    const passwordInput = document.getElementById("passwordInput");
    const eyeIcon = document.getElementById("eyeIcon");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");
    } else {
        passwordInput.type = "password";
        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");
    }
}

// 2. Proses Submit Form Login & Arahkan ke Beranda
function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById("usernameInput").value.trim();
    const password = document.getElementById("passwordInput").value.trim();

    if (username === "" || password === "") {
        alert("Harap isi username/email dan password terlebih dahulu.");
        return;
    }

    // Simpan status login pengguna ke localStorage
    localStorage.setItem("radsUserLogin", JSON.stringify({
        user: username,
        isLoggedIn: true,
        loginTime: new Date().toISOString()
    }));

    // Arahkan ke halaman beranda.html
    window.location.href = "beranda.html";
}

// 3. Simulasi Login via Facebook atau Google
function socialLogin(provider) {
    localStorage.setItem("radsUserLogin", JSON.stringify({
        user: "Pengguna " + provider,
        provider: provider,
        isLoggedIn: true
    }));

    alert("Berhasil masuk menggunakan akun " + provider + "!");
    window.location.href = "beranda.html";
}