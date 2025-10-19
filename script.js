const btn = document.getElementById('btn');
const colorCode = document.getElementById('color-code');


function gerarCor() {
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
  colorCode.textContent = randomColor;
}


btn.addEventListener('click', gerarCor);
