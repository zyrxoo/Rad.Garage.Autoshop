// Format angka ke Rupiah tanpa spasi (sesuai tampilan: Rp.59.500)
function formatRupiah(angka) {
    return "Rp." + angka.toLocaleString("id-ID");
}

// 1. Hitung Total Harga & Update Tampilan Visual Centang
function hitungTotalKeranjang() {
    const cards = document.querySelectorAll(".cart-item-card");
    let totalHarga = 0;
    let totalHargaLama = 0;
    let semuaDicentang = cards.length > 0;

    cards.forEach(card => {
        const itemCheckbox = card.querySelector(".item-check");
        const groupCheckbox = card.querySelector(".item-group-check");
        const qty = parseInt(card.querySelector(".qty-val").value);
        const unitPrice = parseInt(card.getAttribute("data-price"));
        const unitOldPrice = parseInt(card.getAttribute("data-oldprice"));

        // Update tampilan harga di dalam kartu produk (Harga Satuan x Jumlah)
        const subtotalItem = unitPrice * qty;
        card.querySelector(".item-price").innerText = formatRupiah(subtotalItem);

        // Sinkronkan status checked checkbox atas dan bawah dalam satu kartu
        if (itemCheckbox.checked) {
            groupCheckbox.checked = true;
            groupCheckbox.closest(".custom-check-label").classList.add("is-checked");
            itemCheckbox.closest(".custom-check-label").classList.add("is-checked");

            totalHarga += subtotalItem;
            totalHargaLama += unitOldPrice * qty;
        } else {
            groupCheckbox.checked = false;
            groupCheckbox.closest(".custom-check-label").classList.remove("is-checked");
            itemCheckbox.closest(".custom-check-label").classList.remove("is-checked");

            semuaDicentang = false;
        }
    });

    // Update status checkbox "Pilih Semua" di paling atas
    const selectAllTop = document.getElementById("selectAllTop");
    if (selectAllTop) {
        selectAllTop.checked = semuaDicentang;
        const topLabel = selectAllTop.closest(".custom-check-label");
        if (topLabel) {
            if (semuaDicentang) topLabel.classList.add("is-checked");
            else topLabel.classList.remove("is-checked");
        }
    }

    // Update jumlah total item pada label atas
    const countLabel = document.getElementById("totalCountLabel");
    if (countLabel) {
        countLabel.innerText = cards.length;
    }

    // Tampilkan di Ringkasan Belanja sebelah kanan
    const finalDisplay = document.getElementById("finalTotalDisplay");
    const oldDisplay = document.getElementById("oldTotalDisplay");
    if (finalDisplay) finalDisplay.innerText = formatRupiah(totalHarga);
    if (oldDisplay) oldDisplay.innerText = formatRupiah(totalHargaLama);
}

// 2. Sinkronisasi saat checkbox "Pilih Semua" di dalam kartu diklik
function syncItemCheck(groupCheckbox) {
    const card = groupCheckbox.closest(".cart-item-card");
    const itemCheckbox = card.querySelector(".item-check");
    
    // Samakan status centang
    itemCheckbox.checked = groupCheckbox.checked;
    hitungTotalKeranjang();
}

// 3. Centang / Hapus Centang Semua Produk Sekaligus (Tombol Pilih Semua di Atas)
function toggleSelectAll(isChecked) {
    document.querySelectorAll(".item-check").forEach(cb => {
        cb.checked = isChecked;
    });
    hitungTotalKeranjang();
}

// 4. Tambah / Kurangi Kuantitas Item
function ubahJumlah(button, delta) {
    const card = button.closest(".cart-item-card");
    const qtyInput = card.querySelector(".qty-val");
    let qty = parseInt(qtyInput.value) + delta;

    if (qty < 1) qty = 1;
    qtyInput.value = qty;

    // Otomatis centang produk saat jumlahnya diubah agar total di kanan langsung ikut naik
    card.querySelector(".item-check").checked = true;

    hitungTotalKeranjang();
}

// 5. Hapus Satu Item via Ikon Tempat Sampah
function hapusSatuItem(button) {
    const card = button.closest(".cart-item-card");
    card.remove();
    hitungTotalKeranjang();
}

// 6. Hapus Semua Item yang Sedang Dicentang (Tombol "Hapus" merah di atas)
function hapusTerpilih() {
    const checkedCards = document.querySelectorAll(".cart-item-card");
    let adaYangDihapus = false;

    checkedCards.forEach(card => {
        if (card.querySelector(".item-check").checked) {
            card.remove();
            adaYangDihapus = true;
        }
    });

    if (!adaYangDihapus) {
        alert("Pilih minimal 1 produk untuk dihapus.");
        return;
    }

    hitungTotalKeranjang();
}

// 7. Simpan Item Terpilih & Lanjut ke Halaman Checkout
function lanjutCheckout(event) {
    const checkedCards = Array.from(document.querySelectorAll(".cart-item-card"))
        .filter(card => card.querySelector(".item-check").checked);

    if (checkedCards.length === 0) {
        event.preventDefault();
        alert("Pilih minimal 1 produk sebelum menekan Beli Sekarang.");
        return;
    }

    const daftarCheckout = checkedCards.map(card => ({
        nama: card.querySelector("h3").innerText,
        varian: card.querySelector(".variant-tag").innerText,
        harga: parseInt(card.getAttribute("data-price")),
        jumlah: parseInt(card.querySelector(".qty-val").value)
    }));

    localStorage.setItem("radsCheckoutData", JSON.stringify(daftarCheckout));
}

// 8. Interaksi Kotak Pencarian di Navbar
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
    if (searchInput) {
        const kataKunci = searchInput.value.trim();
        if (kataKunci !== "") {
            window.location.href = "produk.html?search=" + encodeURIComponent(kataKunci);
        }
    }
}

// 9. Form Newsletter di Footer
function subscribeNewsletter(event) {
    event.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    if (emailInput) {
        alert("Terima kasih! Email " + emailInput.value + " berhasil terdaftar.");
        emailInput.value = "";
    }
}

// Pasang Event Listener otomatis saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
    // 1. Tangkap klik pada checkbox produk individu agar memicu perhitungan ulang
    document.querySelectorAll(".item-check").forEach(cb => {
        cb.addEventListener("change", hitungTotalKeranjang);
    });

    // 2. Tangkap klik pada checkbox "Pilih Semua" di atas
    const selectAllTop = document.getElementById("selectAllTop");
    if (selectAllTop) {
        selectAllTop.addEventListener("change", function() {
            toggleSelectAll(this.checked);
        });
    }

    // Jalankan perhitungan awal
    hitungTotalKeranjang();
});