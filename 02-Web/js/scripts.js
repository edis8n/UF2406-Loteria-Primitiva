const MAX_NUMEROS = 6; // Cantidad de números a generar (por combinación)

const btnGenerar = document.getElementById("btnGenerar");
const dom_resultado = document.querySelector(".resultado");

crearCasillas(MAX_NUMEROS);
btnGenerar.addEventListener("click", generarCombinacion);

// *************************************** FUNCIONES ***************************************

function crearCasillas(cantidad){
    
    dom_resultado.innerHTML = ""; // Limpiamos nuestro contenedor de resultados

    for (let i = 1; i <= cantidad; i++){
        
        const divNumero = document.createElement("div"); // Creamos nuestro <div>
        
        // Configuramos nuestro div con las siguientes propiedades:

        divNumero.className = "numero"; // class="numero"
        divNumero.id = `n${i}`; // id dinámico que cambiará en cada iteración
        divNumero.textContent = "?"; // Contenido no HTML

        dom_resultado.appendChild(divNumero); // Insertamos nuestro div en el contenedor

    }

}

function generarCombinacion(){

    let arrayNumeros = []; // Declaramos nuestro array --> Su length vale 0 inicialmente

    //            0                  6      ===> Primera vez
    //    -------------------   -----------
    while(arrayNumeros.length < MAX_NUMEROS){ // Mientras que no tengamos todos los números, repetir

        let numeroAleatorio = Math.floor(Math.random() * 49) + 1; // Generamos un entero aleatorio (1 y 49)
        let esRepetido = false; // Al inicio, suponemos que no hay repetidos

        for(let i = 0; i < arrayNumeros.length && !esRepetido; i++){ // Comprobamos cada elemento, si no es repetido

            if (arrayNumeros[i] === numeroAleatorio){ // Si son iguales, hay un repetido --> generamos un nuevo random
                
                esRepetido = true;
            
            }

        }

        if (!esRepetido){ // Sólo si no está repetido en las anteriores posiciones del array

            arrayNumeros.push(numeroAleatorio); // Insertamos nuestro aleatorio no repetido, al final del array

        }

    }

    for (let pos = 0; pos < arrayNumeros.length; pos++) { // Recorremos todo nuestro array
        
        document.getElementById(`n${pos + 1}`).textContent = arrayNumeros[pos]; // Añadimos contenido (números aleatorios sin repetir)
    
    }

}