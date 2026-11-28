// 1. Preview Foto Profil Saat Dipilih
function previewPhoto(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const avatarCircle = document.querySelector(".avatar-circle");
            avatarCircle.innerHTML = `<img src="${e.target.result}" alt="Profile Picture">`;
        }
        reader.readAsDataURL(file);
    }
}

// 2. Hapus Foto Profil
function hapusFoto() {
    const avatarCircle = document.querySelector(".avatar-circle");
    avatarCircle.innerHTML = `<i class="fa-solid fa-user" id="profileAvatarIcon"></i>`;
    document.getElementById("photoInput").value = "";
}

// 3. Simpan Profil
function simpanProfil(event) {
    event.preventDefault();
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    alert("Perubahan profil berhasil disimpan!\nNama: " + firstName + " " + lastName);
}

// 4. Tombol Batalkan
function batalEdit() {
    document.getElementById("firstName").value = "";
    document.getElementById("lastName").value = "";
    document.getElementById("emailInput").value = "";
    alert("Perubahan dibatalkan.");
}

// 5. Tombol Edit Email & Ganti Password
function editEmail() {
    const emailInput = document.getElementById("emailInput");
    emailInput.removeAttribute("readonly");
    emailInput.focus();
    alert("Silakan masukkan email baru.");
}

function gantiPassword() {
    alert("Fitur ganti password akan segera dibuka.");
}

// 6. Tombol Logout
function logoutAkun() {
    if (confirm("Apakah anda yakin ingin keluar dari akun?")) {
        window.location.href = "login.html";
    }
}

// 7. Navbar Search & Newsletter
function toggleSearch() {
    const searchBox = document.getElementById("navSearchBox");
    const searchInput = document.getElementById("navSearchInput");
    if (searchBox && searchInput) {
        searchBox.classList.toggle("open");
        if (searchBox.classList.contains("open")) searchInput.focus();
    }
}

function submitNavSearch(event) {
    event.preventDefault();
    const searchInput = document.getElementById("navSearchInput");
    if (searchInput && searchInput.value.trim() !== "") {
        window.location.href = "produk.html?search=" + encodeURIComponent(searchInput.value.trim());
    }
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    if (emailInput) {
        alert("Terima kasih! Email " + emailInput.value + " berhasil terdaftar.");
        emailInput.value = "";
    }
}