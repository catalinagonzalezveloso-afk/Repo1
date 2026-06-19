          // Obtener los valores de los inputs
            let num1 = Number(document.getElementById("numero1").value);
            let num2 = Number(document.getElementById("numero2").value);

            // Realizar la suma
            let suma = num1 + num2;

            // Mostrar el resultado en el div
            document.getElementById("resultado").textContent = 
                "La suma es: " + suma;