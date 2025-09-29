const canvas = document.getElementById('senoWave'); 
const ctx = canvas.getContext('2d'); 

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let amplitud = 100;
let frecuencia = 0.01;
let velocidad = 0.05;
let offset = 0; 

const MIN_AMPLITUD = 50;
const MAX_AMPLITUD = 150;
const AMPLITUD_RANGO = MAX_AMPLITUD - MIN_AMPLITUD;

function drawWave() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); 

    ctx.beginPath();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgb(0, 150, 255)'; 
    ctx.shadowBlur = 10; 
    ctx.shadowColor = 'rgb(0, 150, 255)'; 

    ctx.moveTo(0, canvas.height / 2); 

    for (let x = 0; x < canvas.width; x++) {
        const y = amplitud * Math.sin(frecuencia * x + offset);

        ctx.lineTo(x, canvas.height / 2 + y);
    }

    ctx.stroke();
}

function animate() {
    offset += velocidad; 

    const factorEscala = (Math.sin(offset * 0.2) + 1) / 2;
    
    amplitud = MIN_AMPLITUD + (AMPLITUD_RANGO * factorEscala);

    drawWave(); 

    requestAnimationFrame(animate);
}

animate();