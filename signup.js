// 1. Fitur Tampilkan / Sembunyikan Password (Ikon Mata)
function togglePassword(inputId, iconId) {
    const passwordInput = document.getElementById(inputId);
    const eyeIcon = document.getElementById(iconId);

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

// 2. Proses Submit Form Sign Up
function handleSignup(event) {
    event.preventDefault();

    const contact = document.getElementById("contactInput").value.trim();
    const username = document.getElementById("usernameInput").value.trim();
    const password = document.getElementById("passwordInput").value.trim();
    const confirmPassword = document.getElementById("confirmPasswordInput").value.trim();

    if (password !== confirmPassword) {
        alert("Password dan Confirm Password tidak sama!");
        return;
    }

    // Simpan data akun baru ke localStorage
    localStorage.setItem("radsUserAccount", JSON.stringify({
        contact: contact,
        username: username,
        password: password,
        isLoggedIn: true
    }));

    alert("Pendaftaran berhasil! Selamat datang di Rad's Garage.");
    window.location.href = "beranda.html";
}

// 3. Simulasi Sign Up via Facebook / Google
function socialSignup(provider) {
    localStorage.setItem("radsUserAccount", JSON.stringify({
        provider: provider,
        isLoggedIn: true
    }));

    alert("Berhasil mendaftar menggunakan akun " + provider + "!");
    window.location.href = "beranda.html";
}
