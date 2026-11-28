//1.1
const canvasMatrix = document.getElementById("canvas1");
const ctx1 = canvasMatrix.getContext('2d');

//1.2
const canvasWidth = canvasMatrix.width;
const canvasHeight = canvasMatrix.height;

//1.3
const symbols = "ЙЦУЕНГШЩЗХЇЄЖЛОРАВІФЯЧСМИТЬБЮ123567890";
const matrix = symbols.split(""); 
console.log(matrix);
const fontSize = 11;
const colums = Math.floor(canvasWidth / fontSize);
const textPosition = [];

for(let i = 0; i < colums; i++){
    textPosition[i] = 1;
}

function drawMatrix(){
    ctx1.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx1.fillRect(0, 0, canvasWidth, canvasHeight);

    ctx1.fillStyle = "#0f0";
    ctx1.font = `&{fontSize}px system_ui`;

    for(let i=0; i < colums; i++) {
        const text = matrix[Math.floor(Math.random() * matrix.length)];
        console.log(text);
        ctx1.fillText(text, i * fontSize, textPosition[i] * fontSize);

        if(textPosition[i]*fontSize > canvasHeight && 
            Math.random() > 0.95
        ){
            textPosition[i] = 0;
        }

        textPosition[i]++;
        //TODO
    }

    requestAnimationFrame(drawMatrix);
}

drawMatrix();