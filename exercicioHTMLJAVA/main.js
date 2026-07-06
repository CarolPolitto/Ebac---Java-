const formulario = document.getElementById('form-validacao');
const campoA = document.getElementById('campo-a');
const campoB = document.getElementById('campo-b');
const mensagem = document.getElementById('mensagem');

formulario.addEventListener('submit', function (event) {
    event.preventDefault();

    const valorA = Number(campoA.value);
    const valorB = Number(campoB.value);

    if (valorB > valorA) {
        mensagem.textContent = 'Formulario valido! O numero B e maior que o numero A.';
        mensagem.className = 'mensagem sucesso';
    } else {
        mensagem.textContent = 'Formulario invalido! O numero B deve ser maior que o numero A.';
        mensagem.className = 'mensagem erro';
    }
});
