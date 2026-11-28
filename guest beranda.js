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
            window.location.href = "guest produk.html?search=" + encodeURIComponent(kataKunci);
        }
    }
}

/* ==================== HERO: SPECIAL OFFER SLIDER ==================== */
const offers = [
    { img: 'mudguard.webp', title: 'Mudguard 34 x 24cm..', desc: 'Suku Cadang Mobil' },
    { img: 'pemadam.webp', title: 'Alat Pemadan 500ML..',     desc: 'Alat Keamanan' },
    { img: 'tali pengikat.webp', title: 'Tali Pemikat Elast..',      desc: 'Aksesoris Sepeda Motor' },
    { img: 'spons.webp',        title: 'Busa Spon Sponge..',         desc: 'Perawatan Kendaraan' }
];
let offerIdx = 0, offerTimer;

function renderOffer() {
    const o = offers[offerIdx];
    document.getElementById('offerImg').src = o.img;
    document.getElementById('offerTitle').textContent = o.title;
    document.getElementById('offerDesc').textContent = o.desc;
}
function offerNav(step) {
    offerIdx = (offerIdx + step + offers.length) % offers.length;
    renderOffer();
    clearInterval(offerTimer);
    offerTimer = setInterval(() => offerNav(1), 5000);
}
offerTimer = setInterval(() => offerNav(1), 5000);

/* ==================== HERO: CARI PART ==================== */
function cariPart(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    const map = { kategori: 'fKategori', merk: 'fMerk', harga: 'fHarga', stok: 'fStok' };
    for (const key in map) {
        const val = document.getElementById(map[key]).value;
        if (val) params.set(key, val);
    }
    window.location.href = 'guest produk.html' + (params.toString() ? '?' + params.toString() : '');
}

/* ==================== ULASAN: SLIDER ==================== */
let reviewIdx = 0;
function perView() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
}
function reviewNav(step) {
    const track = document.getElementById('reviewTrack');
    const total = track.children.length;
    const maxIdx = total - perView();
    reviewIdx += step;
    if (reviewIdx > maxIdx) reviewIdx = 0;
    if (reviewIdx < 0) reviewIdx = maxIdx;
    track.style.transform = `translateX(-${reviewIdx * (100 / perView())}%)`;
}
window.addEventListener('resize', () => { reviewIdx = 0; reviewNav(0); });
setInterval(() => reviewNav(1), 6000);

/* ==================== NEWSLETTER ==================== */
function subscribeNewsletter(e) {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    alert('Terima kasih! ' + input.value + ' sudah terdaftar di newsletter Rad\'s Garage.');
    input.value = '';
}
