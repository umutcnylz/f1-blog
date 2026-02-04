// 🌙 Gece / Gündüz Modu
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    // Buton simgesini değiştir
    if(document.body.classList.contains("dark-theme")){
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});

// 🎬 Netflix tarzı yatay scroll (row & slider)
// Tüm .row ve .slider elementlerini seç
const rows = document.querySelectorAll(".row, .slider");

rows.forEach(row => {
    let isDown = false;
    let startX;
    let scrollLeft;

    row.addEventListener("mousedown", (e) => {
        isDown = true;
        row.classList.add("active");
        startX = e.pageX - row.offsetLeft;
        scrollLeft = row.scrollLeft;
    });

    row.addEventListener("mouseleave", () => {
        isDown = false;
        row.classList.remove("active");
    });

    row.addEventListener("mouseup", () => {
        isDown = false;
        row.classList.remove("active");
    });

    row.addEventListener("mousemove", (e) => {
        if(!isDown) return;
        e.preventDefault();
        const x = e.pageX - row.offsetLeft;
        const walk = (x - startX) * 2; // Kaydırma hızı
        row.scrollLeft = scrollLeft - walk;
    });
});

// ✅ Dokunmatik cihazlar için touch scroll zaten doğal çalışıyor
