const carrito = document.getElementById('carrito');
const elementos1 = document.getElementById('lista-1');
const lista = document.querySelector ('#lista-carrito tbody');
const VaciarCarritoBtn = document.getElementById('vaciar-carrito');

cargarEventListeners();

function cargarEventListeners() {
    elementos1.addEventListener('click', comprarElemento);
    carrito.addEventListener('click', eliminarElemento);
    VaciarCarritoBtn.addEventListener('click', vaciarCarrito);

}


function comprarElemento(e) {
    e.preventDefault();
    if(e.target.classList.contains('agregar-carrito')) {
        const elemento = e.target.parentElement.parentElement;
        leerDatosElemento(elemento);
    }
}

function leerDatosElemento(elemento) {
    const infoElemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent,
        precio: elemento.querySelector('.precio').textContent,
        id: elemento.querySelector('a').getAttribute('data-id')
    }
    insertarCarrito(infoElemento);
}

function insertarCarrito(elemento) {
    
    const existe = [...lista.querySelectorAll('tr')]
        .find(row => row.querySelector('.borrar').dataset.id === elemento.id);

    if (existe) {
     
        let cantidadCell = existe.querySelector('.cantidad');
        if (cantidadCell) {
            cantidadCell.textContent = parseInt(cantidadCell.textContent) + 1;
        } else {
            const nuevaCelda = document.createElement('td');
            nuevaCelda.classList.add('cantidad');
            nuevaCelda.textContent = 2; 
            existe.appendChild(nuevaCelda);
        }
    } else {
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${elemento.imagen}" width=100 /></td>
            <td>${elemento.titulo}</td>
            <td>${elemento.precio}</td>
            <td><a href="#" class="borrar" data-id="${elemento.id}">x</a></td>
        `;
        lista.appendChild(row);
    }
}



function eliminarElemento(e) {
    e.preventDefault();
    let elemento,
        elementoId;
    if(e.target.classList.contains('borrar')) {
        const elementoId = e.target.getAttribute('data-id');
        e.target.parentElement.parentElement.remove();
        elemento = e.target.parentElement.parentElement;
        elementoId = elemento.querySelector('a').getAttribute('data-id');
    }    
}


function vaciarCarrito(e) {
    e.preventDefault();
    lista.innerHTML = '';
}



