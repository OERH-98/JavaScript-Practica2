//El punto de partida de este rograma es el boton "Calcular Precio".

//1. Almacenmos la referencia al boton en una constante
const btnCalcularPrecio = document.getElementById("calcularPrecio")

//2. Agregamos un "Event Listener" al botón para controlar lo que sucede cuando el usuario hace clic en el.
btnCalcularPrecio.addEventListener("click", function (e) {
    //3. Evitamos que el formulario se envia y recargue la página
    e.preventDefault(); //El form no se manda
    //4. Capturamos los valores que el usuario introdujo en los campos del formulario.
    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const iva = document.getElementById("iva").value;

    //5. Establecer el valor del IVA
    let valorIva = 0;
    if (iva == 1) {
        valorIva = 0.13; // IVA del 13%

    } else { // Esta sentencia se puede obviar en este ejemplo
        valorIva = 0.0; // Sin IVA
    }

    //6. Calcular precios
        //Calcular IVA del producto
        if(precio >= 0){
            const ivaProducto = precio * valorIva;
    
        //Sumar el IVA obtenido al precio original del producto
        const precioFinal = precio + ivaProducto;

    //7. Mostrar el resultado al usuario
    document.getElementById("nombreProducto").textContent = nombre;
    document.getElementById("precioOriginal").textContent = precio.toFixed(2);
    document.getElementById("precioFinal").textContent = precioFinal.toFixed(2);
    
    //8. Hacer la sección de resultados
    document.getElementById("resultados").classList.remove("d-none");


        }else{
            alert("No se pueden agregar valores nulos")
        }
    
});

