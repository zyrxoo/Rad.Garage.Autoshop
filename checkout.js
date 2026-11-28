const ONGKIR = 10000;
const DISKON = 2348;

// Format Angka ke Rupiah
function formatRupiah(angka) {
    return "Rp." + Math.max(0, angka).toLocaleString("id-ID");
}

// 1. Hitung Ulang Total Pembayaran Secara Dinamis
function hitungTotalCheckout() {
    let subtotalProduk = 0;

    document.querySelectorAll(".checkout-product-item").forEach(item => {
        const hargaSatuan = parseInt(item.getAttribute("data-price"));
        const jumlah = parseInt(item.querySelector(".qty-val").value);
        subtotalProduk += hargaSatuan * jumlah;
    });

    const totalSebelumDiskon = subtotalProduk + ONGKIR;
    const totalAkhir = Math.max(0, totalSebelumDiskon - DISKON);

    document.getElementById("summarySubtotal").innerText = formatRupiah(subtotalProduk);
    document.getElementById("summaryDiscount").innerText = "-" + formatRupiah(DISKON);
    document.getElementById("summaryShipping").innerText = formatRupiah(ONGKIR);
    document.getElementById("summaryOldTotal").innerText = formatRupiah(totalSebelumDiskon);
    document.getElementById("summaryFinalTotal").innerText = formatRupiah(totalAkhir);
}

// 2. Ubah Kuantitas (+ / -)
function ubahJumlah(button, delta) {
    const stepper = button.parentElement;
    const input = stepper.querySelector(".qty-val");
    let qty = parseInt(input.value) + delta;

    if (qty < 1) {
        if (confirm("Hapus produk ini dari daftar checkout?")) {
            stepper.closest(".checkout-product-item").remove();
        } else {
            return;
        }
    } else {
        input.value = qty;
    }

    hitungTotalCheckout();
}

// 3. Tambahkan Produk Rekomendasi ke Daftar Checkout
function tambahProdukLain(namaProduk, harga, imgUrl) {
    const listContainer = document.getElementById("checkoutProductList");

    const itemHTML = `
        <div class="checkout-product-item" data-price="${harga}">
            <img src="${imgUrl}" alt="Produk">
            <div class="item-info">
                <h3>${namaProduk}</h3>
                <span class="item-variant">Varian Standar</span>
                <div class="item-price">${formatRupiah(harga)}</div>
            </div>
            <div class="qty-stepper">
                <button type="button" onclick="ubahJumlah(this, -1)">-</button>
                <input type="text" class="qty-val" value="1" readonly>
                <button type="button" onclick="ubahJumlah(this, 1)">+</button>
            </div>
        </div>
    `;

    listContainer.insertAdjacentHTML("beforeend", itemHTML);
    hitungTotalCheckout();
}

// 4. Tombol Beli Sekarang
function prosesCheckout() {
    const items = document.querySelectorAll(".checkout-product-item");
    if (items.length === 0) {
        alert("Keranjang checkout masih kosong! Silakan tambahkan produk terlebih dahulu.");
        return;
    }

    const metodeTerpilih = document.querySelector('input[name="paymentMethod"]:checked');
    const namaMetode = metodeTerpilih ? metodeTerpilih.value : "COD";
    const totalBayar = document.getElementById("summaryFinalTotal").innerText;
    const catatan = document.getElementById("buyerNote").value.trim();

    alert(
        "Pesanan Berhasil Dibuat!\n" +
        "Metode Pembayaran: " + namaMetode + "\n" +
        "Total Pembayaran: " + totalBayar +
        (catatan ? "\nCatatan: " + catatan : "")
    );

    localStorage.removeItem("radsCheckoutData");
    window.location.href = "riwayat.html";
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

// Inisialisasi saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
    hitungTotalCheckout();
});