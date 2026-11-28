// 1. Preview Gambar Langsung di Slot Saat Dipilih dari Folder Komputer
function previewSlotImage(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        const slotLabel = input.parentElement;

        reader.onload = function(e) {
            slotLabel.classList.remove("empty-slot");
            slotLabel.classList.add("has-image");

            // Hapus ikon plus jika masih ada
            const icon = slotLabel.querySelector("i");
            if (icon) icon.remove();

            // Hapus preview lama jika user mengganti foto
            const oldImg = slotLabel.querySelector("img");
            if (oldImg) oldImg.remove();

            // Tambahkan gambar baru ke dalam slot
            const img = document.createElement("img");
            img.src = e.target.result;
            img.alt = "Preview Foto Produk";
            slotLabel.insertBefore(img, input);
        };

        reader.readAsDataURL(input.files[0]);
    }
}

// 2. Tambah Baris Pilihan Varian Baru
function tambahPilihanBaru() {
    const form = document.getElementById("adminProductForm");
    const variantRow = document.querySelector(".category-variant-row");

    const newRow = document.createElement("div");
    newRow.className = "form-row";
    newRow.innerHTML = `
        <label class="form-label"></label>
        <div style="display: grid; grid-template-columns: 1fr auto; gap: 12px; align-items: center;">
            <input type="text" class="form-input" placeholder="Ketik nama varian tambahan..">
            <button type="button" onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: #ef4444; cursor: pointer; font-size: 14px;" title="Hapus Varian">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `;

    form.insertBefore(newRow, variantRow.nextSibling);
}

// 3. Submit Produk Baru
function submitNewProduct(event) {
    event.preventDefault();
    const nama = document.getElementById("productName").value;
    const kategori = document.getElementById("productCategory").value;
    alert("Produk baru '" + nama + "' berhasil ditambahkan ke kategori '" + kategori + "'!");
    window.location.href = "admin produk.html";
}

// 4. Tombol Arsipkan & Batalkan
function arsipkanProduk() {
    if (confirm("Simpan produk ini sebagai draf / arsip?")) {
        alert("Produk berhasil disimpan ke arsip.");
        window.location.href = "admin produk.html";
    }
}

function batalkanPerubahan() {
    if (confirm("Batalkan penambahan produk dan kembali ke halaman produk?")) {
        window.location.href = "admin produk.html";
    }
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
        window.location.href = "admin produk.html?search=" + encodeURIComponent(searchInput.value.trim());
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