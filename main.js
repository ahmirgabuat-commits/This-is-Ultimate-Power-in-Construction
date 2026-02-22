AOS.init({ duration: 1000, once: false });

const cursor = document.getElementById('cursor');
const blur = document.getElementById('cursor-blur');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    blur.animate({
        left: (e.clientX - 22) + 'px',
        top: (e.clientY - 22) + 'px'
    }, { duration: 400, fill: "forwards" });
});

// FIXED: Lines 24-32 now use hex code strings
document.addEventListener('mousedown', () => {
    blur.style.transform = "scale(0.7)";
    cursor.style.backgroundColor = "#007BFF"; 
});

document.addEventListener('mouseup', () => {
    blur.style.transform = "scale(1)";
    cursor.style.backgroundColor = "#007BFF";
});