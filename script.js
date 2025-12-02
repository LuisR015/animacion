let pos = -200;
let meta = window.innerWidth * 0.35;

function mover() {
    if (pos < meta) {
        pos += 3;
        document.getElementById("L").style.left = pos + "px";
        requestAnimationFrame(mover);
    }
}

mover();
