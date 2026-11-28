// 1. Filter Transaksi Berdasarkan Tab
function filterTransaksi(status, button) {
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const cards = document.querySelectorAll(".transaction-card");
    cards.forEach(card => {
        const cardStatus = card.getAttribute("data-status");
        if (status === 'semua' || cardStatus === status) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// 2. Pencarian Transaksi Berdasarkan Nama Produk
function cariTransaksi() {
    const keyword = document.getElementById("historySearchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".transaction-card");

    cards.forEach(card => {
        const title = card.querySelector("h3").innerText.toLowerCase();
        if (title.includes(keyword)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// 3. Tombol Beli Lagi
function beliLagi(namaProduk) {
    let keranjang = JSON.parse(localStorage.getItem("radsCheckoutData")) || [];
    
    keranjang.push({
        nama: namaProduk,
        varian: "Varian Standar",
        harga: 25000,
        jumlah: 1
    });

    localStorage.setItem("radsCheckoutData", JSON.stringify(keranjang));
    alert("Produk '" + namaProduk + "' berhasil dimasukkan kembali ke keranjang!");
    window.location.href = "keranjang.html";
}

// 4. Tombol Ulasan
function beriUlasan() {
    alert("Mengarahkan ke halaman ulasan produk...");
}

// 5. Navbar Search & Newsletter Footer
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