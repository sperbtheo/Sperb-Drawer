const button = document.getElementById("botao");
const resultadoEl = document.getElementById("resultado");
const numeroEl = document.getElementById("numero");
const closeBtn = document.getElementById("close");

function sortear() {
    const minValue = parseInt(document.getElementById("min").value);
    const maxValue = parseInt(document.getElementById("max").value);

    if (isNaN(minValue) || isNaN(maxValue) || minValue > maxValue) {
        numeroEl.textContent = "Por favor, insira valores válidos.";
        resultadoEl.style.display = 'flex';
        return;
    }

    const resultado = Math.floor(Math.random() * (maxValue - minValue + 1)) + minValue;
    numeroEl.textContent = resultado;
    resultadoEl.style.display = 'flex';
}

button.addEventListener("click", sortear);

closeBtn.addEventListener("click", () => {
    resultadoEl.style.display = 'none';
});