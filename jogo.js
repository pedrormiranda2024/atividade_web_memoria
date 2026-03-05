var tipoDeJogo;

function mudarTexto (tipo) {
    const texto = document.querySelector("#nome");

    if (tipo == "carro") {
        texto.innerHTML = "Carro";
        texto.style.setProperty('visibility', 'visible');
    }
    else if (tipo == "moto") {
        texto.innerHTML = "Moto";
        texto.style.setProperty('visibility', 'visible');
    }
    else if (tipo == "jet") {
        texto.innerHTML = "Jetski";
        texto.style.setProperty('visibility', 'visible');
    }
}

function selectTipoDeJogo (tipo) {
    tipoDeJogo = tipo;
}

function esconderTexto () {
    const texto = document.querySelector("#nome");
    texto.style.setProperty('visibility', 'hidden');
}

const img1 = document.getElementById("img1");
img1.addEventListener("click", virarCard(img1));

function mostrarImagem(id) {
    var foto = document.getElementById(id);
    console.log(id);
    if (id == "img1") {
        foto.style.backgroundImage = "url('imagens/carro/carro01.png')";
    }
}