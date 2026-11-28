// Variabel state produk aktif
let currentPrice = 11500;
let currentStock = 133;
let currentVariant = "Standar";

// Format angka ke Rupiah
function formatRupiah(angka) {
    return "Rp. " + angka.toLocaleString("id-ID");
}

// 1. Ganti Gambar Utama saat Thumbnail diklik
function changeImage(thumbElement) {
    document.getElementById("mainProductImg").src = thumbElement.src;
    document.querySelectorAll(".thumb").forEach(img => img.classList.remove("active"));
    thumbElement.classList.add("active");
}

// 2. Pilih Varian Produk
function selectVariant(button) {
    // Update tombol aktif
    document.querySelectorAll(".variant-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    // Ambil data dari atribut tombol
    currentVariant = button.getAttribute("data-name");
    currentPrice = parseInt(button.getAttribute("data-price"));
    currentStock = parseInt(button.getAttribute("data-stock"));

    // Reset jumlah ke 1
    document.getElementById("qtyInput").value = 1;

    // Update tampilan teks & harga
    document.getElementById("selectedVariantName").innerText = currentVariant;
    document.getElementById("sidebarVariantText").innerText = "Varian " + currentVariant;
    document.getElementById("stockDisplay").innerText = currentStock;
    document.getElementById("displayPrice").innerText = formatRupiah(currentPrice);

    hitungSubtotal();
}

// 3. Tambah / Kurangi Jumlah Pesanan
function updateQty(delta) {
    const qtyInput = document.getElementById("qtyInput");
    let qty = parseInt(qtyInput.value) + delta;

    if (qty < 1) qty = 1;
    if (qty > currentStock) {
        alert("Jumlah melebihi sisa stok (" + currentStock + ")");
        qty = currentStock;
    }

    qtyInput.value = qty;
    hitungSubtotal();
}

// Hitung ulang Subtotal & Harga Coret
function hitungSubtotal() {
    const qty = parseInt(document.getElementById("qtyInput").value);
    const subtotal = currentPrice * qty;
    const originalPrice = Math.round(subtotal * 1.25);

    document.getElementById("subtotalDisplay").innerText = formatRupiah(subtotal);
    document.getElementById("originalPriceText").innerText = formatRupiah(originalPrice);
}

// 4. Simpan data ke localStorage lalu arahkan ke keranjang.html
function simpanKeKeranjang(event) {
    const qty = parseInt(document.getElementById("qtyInput").value);
    const itemKeranjang = {
        nama: "PAKET HEMAT CUCI KENDARAAN MOTOR/MOBIL",
        varian: currentVariant,
        harga: currentPrice,
        jumlah: qty,
        total: currentPrice * qty
    };
    localStorage.setItem("keranjangTerakhir", JSON.stringify(itemKeranjang));
    // Biarkan tag <a href="keranjang.html"> melanjutkan navigasi ke keranjang.html
}

// 5. Simpan data checkout lalu arahkan ke checkout.html
function beliSekarang(event) {
    const qty = parseInt(document.getElementById("qtyInput").value);
    const dataCheckout = {
        nama: "PAKET HEMAT CUCI KENDARAAN MOTOR/MOBIL",
        varian: currentVariant,
        harga: currentPrice,
        jumlah: qty,
        total: currentPrice * qty
    };
    localStorage.setItem("checkoutItem", JSON.stringify(dataCheckout));
    // Biarkan tag <a href="checkout.html"> melanjutkan navigasi ke checkout.html
}

// Variabel penyimpan jumlah bintang yang dipilih (default 5)
let selectedRating = 5;

// Fungsi saat bintang ulasan diklik (1 sampai 5)
function setRating(rating) {
    selectedRating = rating;
    const stars = document.querySelectorAll("#starPicker i");
    stars.forEach(star => {
        const starValue = parseInt(star.getAttribute("data-rating"));
        if (starValue <= rating) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });
}

// 6. Tambah Ulasan Baru secara langsung di halaman
function submitReview(event) {
    event.preventDefault();
    const input = document.getElementById("reviewInput");
    const teksUlasan = input.value.trim();
    if (!teksUlasan) return;

    const reviewList = document.getElementById("reviewList");
    const waktuSekarang = new Date().toISOString().slice(0, 16).replace("T", " ");
    const bintangHTML = "★".repeat(selectedRating) + "☆".repeat(5 - selectedRating);

    const reviewHTML = `
        <article class="review-item">
            <div class="reviewer-avatar"><i class="fa-solid fa-user"></i></div>
            <div class="review-content">
                <div class="review-stars">${bintangHTML}</div>
                <p class="review-meta">${waktuSekarang} | Variasi: ${currentVariant}</p>
                <p class="review-text">${teksUlasan}</p>
            </div>
        </article>
    `;

    reviewList.insertAdjacentHTML("afterbegin", reviewHTML);
    input.value = "";
    setRating(5); // Reset bintang kembali ke 5
}

// 7. Pencarian cepat di Navbar (arahkan ke produk.html)
// 7. Buka/Tutup Kotak Pencarian di Navbar
function toggleSearch() {
    const searchBox = document.getElementById("navSearchBox");
    const searchInput = document.getElementById("navSearchInput");

    searchBox.classList.toggle("open");

    if (searchBox.classList.contains("open")) {
        searchInput.focus();
    } else {
        searchInput.value = "";
    }
}

// Arahkan ke halaman produk.html saat tekan Enter di pencarian
function submitNavSearch(event) {
    event.preventDefault();
    const kataKunci = document.getElementById("navSearchInput").value.trim();
    if (kataKunci !== "") {
        window.location.href = "produk.html?search=" + encodeURIComponent(kataKunci);
    }
}

// Menutup kotak search otomatis jika klik di luar area search
document.addEventListener("click", function (event) {
    const searchBox = document.getElementById("navSearchBox");
    const searchInput = document.getElementById("navSearchInput");
    if (searchBox && !searchBox.contains(event.target) && searchInput.value.trim() === "") {
        searchBox.classList.remove("open");
    }
});

// 8. Form Newsletter di Footer
function subscribeNewsletter(event) {
    event.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    alert("Terima kasih! Email " + emailInput.value + " berhasil terdaftar di newsletter Rad's Garage.");
    emailInput.value = "";
}

// Inisialisasi subtotal awal saat halaman dibuka
document.addEventListener("DOMContentLoaded", hitungSubtotal);

// Fungsi memunculkan / menyembunyikan ulasan lainnya di halaman yang sama
function toggleUlasanLainnya(button) {
    const extraReviews = document.getElementById("extraReviews");
    
    if (extraReviews) {
        extraReviews.classList.toggle("show");
        
        if (extraReviews.classList.contains("show")) {
            button.innerHTML = 'Sembunyikan Ulasan <i class="fa-solid fa-chevron-up"></i>';
        } else {
            button.innerHTML = 'Lihat Lainnya <i class="fa-solid fa-chevron-down"></i>';
        }
    }
}