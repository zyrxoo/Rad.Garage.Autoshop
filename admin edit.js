// 1. Fungsi untuk Membuka Folder Komputer & Menambahkan Foto ke Halaman
function handleFileSelect(event) {
    const files = event.target.files;
    if (files && files.length > 0) {
        const file = files[0];
        const reader = new FileReader();

        reader.onload = function(e) {
            const uploadGrid = document.getElementById("photoUploadGrid");
            const addSlotBtn = uploadGrid.querySelector(".add-slot");

            // Buat slot foto baru dengan gambar yang dipilih dari komputer
            const newSlot = document.createElement("div");
            newSlot.className = "photo-slot";
            newSlot.innerHTML = `<img src="${e.target.result}" alt="Uploaded Photo">`;

            // Masukkan sebelum tombol plus
            uploadGrid.insertBefore(newSlot, addSlotBtn);
        };

        reader.readAsDataURL(file);
    }
}

// 2. Tambah Pilihan Varian Produk
function tambahPilihanBaru() {
    const form = document.getElementById("adminProductForm");
    const variantRow = document.querySelector(".category-variant-row");

    const newRow = document.createElement("div");
    newRow.className = "form-row category-variant-row";
    newRow.style.marginTop = "10px";
    newRow.innerHTML = `
        <label class="form-label"></label>
        <div class="category-variant-inputs">
            <input type="text" class="form-input" placeholder="Sub-kategori / Tipe..">
            <span class="variant-label-text">Varian</span>
            <input type="text" class="form-input" placeholder="Nama Varian..">
        </div>
    `;

    form.insertBefore(newRow, variantRow.nextSibling);
}

// 3. Tombol Unggah (Submit Form)
function submitAdminProduct(event) {
    event.preventDefault();
    const namaProduk = document.getElementById("productName").value;
    alert("Produk '" + namaProduk + "' berhasil diunggah dan disimpan!");
    window.location.href = "admin detail.html";
}

// 4. Tombol Arsipkan
function arsipkanProduk() {
    if (confirm("Arsip produk ini? Produk tidak akan tampil di etalase pembeli.")) {
        alert("Produk berhasil diarsipkan.");
        window.location.href = "admin detail.html";
    }
}

// 5. Tombol Batalkan
function batalkanPerubahan() {
    if (confirm("Batalkan perubahan dan kembali ke halaman produk?")) {
        window.location.href = "admin detail.html";
    }
}

// 6. Navbar Search & Newsletter Footer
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