
function parpadear() {
    Ocultar()
    setTimeout(Mostrar, 1500)
}

function Mostrar() {
    const elements = document.querySelectorAll('.description section > div');
    elements.forEach(element => {
        element.style.display = 'block';
    })
}

function Ocultar() {
    const elements = document.querySelectorAll('.description section > div');
    elements.forEach(element => {
        element.style.display = 'none';
    });
}

setInterval(() => {
    parpadear()
}, 3000);