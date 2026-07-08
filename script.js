const noBtn = document.getElementById("no");

function moveButton(e) {
    if (e) e.preventDefault();

    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseover", moveButton);   // Desktop
noBtn.addEventListener("touchstart", moveButton);  // Mobile
noBtn.addEventListener("click", moveButton);       // Backup

moveButton();