// Fungsi untuk menghapus seluruh notifikasi saat tombol bawah diklik
function hapusSemuaNotifikasi() {
    const listContainer = document.getElementById("notificationList");
    if (listContainer) {
        listContainer.innerHTML = `
            <div style="text-align: center; padding: 40px 0; color: #6b7280; font-size: 14px;">
                <i class="fa-solid fa-bell-slash" style="font-size: 32px; margin-bottom: 12px; display: block; color: #9ca3af;"></i>
                Belum ada notifikasi saat ini.
            </div>
        `;
    }
}

// Fitur Interaksi Search di Navbar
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