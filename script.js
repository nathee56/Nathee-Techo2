// --- Navigation Logic ---
function showSection(sectionId) {
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(sec => {
        sec.classList.remove('active-section');
        setTimeout(() => { if (!sec.classList.contains('active-section')) sec.style.display = 'none'; }, 500);
    });

    document.querySelectorAll('.bg-layer').forEach(bg => bg.classList.remove('active-bg'));
    if (sectionId === 'home') document.getElementById('bg-home').classList.add('active-bg');
    else if (sectionId === 'comingsoon') document.getElementById('bg-comingsoon').classList.add('active-bg');
    else document.getElementById('bg-pastel').classList.add('active-bg');

    const target = document.getElementById(sectionId);
    if (sectionId === 'home') target.style.display = 'flex';
    else if (sectionId === 'story' || sectionId === 'gallery') target.style.display = 'block';
    else target.style.display = 'flex';

    void target.offsetWidth;
    target.classList.add('active-section');

    if (sectionId === 'home') window.scrollTo(0, 0);

    document.querySelectorAll('.nav-links li').forEach(li => li.classList.remove('active-link'));
    const navItem = document.getElementById('nav-' + sectionId);
    if (navItem) navItem.classList.add('active-link');

    if (sectionId === 'story') {
        playMusicAt(5);
        revealStory();
    }
}

function revealStory() {
    const chapters = document.querySelectorAll('.anim-item');
    chapters.forEach(ch => ch.classList.remove('show-content'));
    chapters.forEach((ch, index) => {
        setTimeout(() => { ch.classList.add('show-content'); }, index * 200 + 100);
    });
}

const audio = document.getElementById('bgMusic');
let isPlaying = false;
function playMusicAt(seconds) {
    if (audio.paused) {
        audio.currentTime = seconds;
        audio.play().then(() => isPlaying = true).catch(e => console.log("Blocked"));
    }
}
function toggleMusicManually() {
    if (isPlaying) audio.pause(); else audio.play();
    isPlaying = !isPlaying;
}

const startDate = new Date(2025, 10, 5).getTime();
setInterval(() => {
    const now = new Date().getTime();
    const diff = Math.abs(now - startDate);
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    if (document.getElementById('d')) {
        document.getElementById('d').innerText = d;
        document.getElementById('h').innerText = h;
        document.getElementById('m').innerText = m;
        document.getElementById('s').innerText = s;
    }
    if (document.getElementById('ft-d')) {
        document.getElementById('ft-d').innerText = d;
        document.getElementById('ft-h').innerText = h;
        document.getElementById('ft-m').innerText = m;
        document.getElementById('ft-s').innerText = s;
    }
}, 1000);

function showPopup(type) {
    const overlay = document.getElementById('popup-overlay');
    const t = document.getElementById('popup-title');
    const d = document.getElementById('popup-desc');
    const i = document.getElementById('popup-icon');
    overlay.style.display = 'flex';
    if (type === 'angry') {
        t.innerText = "ดีกันนะ..."; d.innerText = "นทีขอโทษครับ รักเตโชนะครับ";
        i.innerHTML = '<i class="fas fa-heart-broken" style="color:#ff6b6b; font-size:3rem; margin-bottom:10px;"></i>';
    } else if (type === 'tired') {
        t.innerText = "คนเก่ง..."; d.innerText = "เหนื่อยก็พักนะ นทีอยู่ตรงนี้";
        i.innerHTML = '<i class="fas fa-battery-half" style="color:#feca57; font-size:3rem; margin-bottom:10px;"></i>';
    } else if (type === 'miss') {
        t.innerText = "คิดถึง..."; d.innerText = "อีกนิดเดียวนะ จะได้เจอกันแล้ว";
        i.innerHTML = '<i class="fas fa-heart" style="color:#ff9ff3; font-size:3rem; margin-bottom:10px;"></i>';
    }
}
function closePopup() { document.getElementById('popup-overlay').style.display = 'none'; }
window.onload = () => showSection('home');