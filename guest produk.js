// 1. Filter Produk Berdasarkan Kategori Sidebar
function filterKategori(kategori, element) {
    // Atur status active pada menu kategori
    document.querySelectorAll("#categoryList li").forEach(li => {
        li.classList.remove("active");
        const icon = li.querySelector("i");
        if (icon) icon.remove();
    });

    element.classList.add("active");
    element.insertAdjacentHTML("afterbegin", '<i class="fa-solid fa-chevron-right"></i> ');

    // Filter kartu produk
    const cards = document.querySelectorAll(".product-card");
    cards.forEach(card => {
        const cardCat = card.getAttribute("data-category");
        if (kategori === "semua" || cardCat === kategori) {
            card.style.display = "flex";
        } else {
            card.style.display = "none";
        }
    });
}

// 2. Urutkan Produk (Populer, Terbaru, Terlaris)
function urutkanProduk(tipe, button) {
    document.querySelectorAll(".sort-btn").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const grid = document.getElementById("productGrid");
    const cards = Array.from(grid.querySelectorAll(".product-card"));

    cards.sort((a, b) => {
        if (tipe === "terlaris") {
            return parseInt(b.getAttribute("data-sold")) - parseInt(a.getAttribute("data-sold"));
        } else if (tipe === "populer") {
            return parseFloat(b.getAttribute("data-rating")) - parseFloat(a.getAttribute("data-rating"));
        }
        return 0; // Terbaru (urutan default)
    });

    cards.forEach(card => grid.appendChild(card));
}

// 3. Tombol Liat Lainnya
function muatLebihBanyak() {
    alert("Semua produk unggulan Rad's Garage sudah ditampilkan!");
}

// 4. Tangkap Parameter Search dari URL (jika mencari dari halaman lain)
document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const searchKeyword = params.get("search");
    
    if (searchKeyword) {
        const keyword = searchKeyword.toLowerCase();
        document.querySelectorAll(".product-card").forEach(card => {
            const title = card.querySelector("h3").innerText.toLowerCase();
            card.style.display = title.includes(keyword) ? "flex" : "none";
        });
    }
});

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
    if (searchInput) {
        const keyword = searchInput.value.trim().toLowerCase();
        document.querySelectorAll(".product-card").forEach(card => {
            const title = card.querySelector("h3").innerText.toLowerCase();
            card.style.display = title.includes(keyword) ? "flex" : "none";
        });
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