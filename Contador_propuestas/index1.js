let candidatos = [];
let maxPropuestas = 0;


function agregarCandidato() {

    const nombre = document.getElementById("nombrePropuesta").value.trim()
    if (maxPropuestas === 0) {
        alert("Selecciona primero la cantidad de propuestas.");
        return;
    }

    if (candidatos.length < maxPropuestas) {
        candidatos.push({ nombre, votos: 0 });
        mostrarCandidatos();
    } else {
        alert("Ya se alcanzó el máximo de propuestas.");
    }

}
function setPropuestas(cantidad) {
    maxPropuestas = cantidad;
    candidatos = [];
    alert(`Máximo de propuestas permitido: ${cantidad}`);
}


function asignarVotos(index) {
    const input = document.getElementById(`votos-${index}`);
    const votos = parseInt(input.value);

    if (isNaN(votos) || votos < 0) {
        alert("Introduce un número válido");
        return;
    }
    candidatos[index].votos = votos;
    mostrarCandidatos();

}


function quorum(votos, ganador) {
    const inputCantidad = document.getElementById("cantidadp");
    const cantidadPersonas = parseInt(inputCantidad.value);
    const quorumNecesario = Math.ceil(cantidadPersonas / 2);


    let mensajeGanador = "";

    if (quorumNecesario + 1 > votos) {
        mensajeGanador = "❌ No hubo ganador (faltaron votos para alcanzar el quórum)";
    } else {
        mensajeGanador = `🏆 Ganador: ${ganador || "Ninguno"} 🏆`;
    }

    return mensajeGanador;
}



function abrirTop() {
    const top = [...candidatos]
        .sort((a, b) => b.votos - a.votos)
        .slice(0, 3);

    const total = candidatos.reduce((sum, c) => sum + c.votos, 0);
    const ganador = top[0]?.nombre;
    const mensajeGanador = quorum(total, ganador);

    let contenido = `
<html>
<head>
    <title>Propuesta</title>
    <style>
        body {
            font-family: "Bebas Neue", sans-serif;
            text-align: center;
            background: #5a5454;
            margin: 0;
            padding: 20px;
        }

        .resultados {
            background: #51984c;
            border-radius: 15px;
            padding: 20px;
            max-width: 50%;
            border: #16c00a 5px solid;
            min-height: 400px;
            margin: auto;
            box-shadow: 0 0 15px rgba(0,0,0,0.2);
        }

        .resultados h1 {
            font-size: 36px;
            background: #fff;
            border-radius: 15px;
            padding: 10px;
            border: #222922 3px solid; 
        }
            
        .caja {
            background: #fff;
            border-radius: 15px;
            border: #222922 3px solid;
            margin-top: 15px;
            padding: 10px;
        }
        .caja1 {
            background: #fff;
            border-radius: 15px;
            margin-top: 15px;
            padding: 10px;
            border: #222922 3px solid;
        }
        .caja2 {
            background: #fff;
            border-radius: 15px;
            margin-top: 15px;
            border: #222922 3px solid;
            padding: 10px;
        }

        .caja h1 {
            margin: 10px;
            padding: 50px;
            width: auto;
            font-size: 28px;
            color: #1e1717;
            text-transform: uppercase;
        }

        h2 {
            color: #1e1717;
            font-size: 32px;
            width: auto;
            text-transform: uppercase;
            font-size: 28px;
            color: #1e1717;
        }
    </style>
</head>
<body>

<div class="resultados">

    <h1>🏅 TABLA DE RESULTADOS 🏅</h1>

    <div class="caja">
        <h1>${mensajeGanador}</h1>
    </div>

    <div class="caja1">
`;

    if (top.length === 0) {
        contenido += `<h2>No hay datos</h2>`;
    } else {
        top.forEach(c => {
            contenido += `<h2>${c.nombre} = ${c.votos}</h2>`;
        });
    }

    contenido += `
       
    </div>


    <div class="caja2">
        <h2>📊 Total de votos 📊</h2>
            <h2> ${total}</h2>
     </div>
</div>

</body>
</html>
`;

    const nuevaVentana = window.open(
        "",
        "Resultados",
        `popup=yes,width=${screen.width},height=${screen.height},left=${screen.width},top=0`
    );
    nuevaVentana.document.write(contenido);
    nuevaVentana.document.close();

}


function eliminarCandidato(index) {
    candidatos.splice(index, 1);
    mostrarCandidatos();
}




function mostrarCandidatos() {
    const contenedor = document.getElementById("listaCandidatos");
    contenedor.innerHTML = "";

    candidatos.forEach((c, index) => {

        contenedor.innerHTML += `
            <div class="card col-sm-12 col-md-6 col-lg-4">
            <button class="eliminar-btn" onclick="eliminarCandidato(${index})">X</button>
               <div class="nombrecandidato"> 
                  <h2>${c.nombre}</h2>
               </div>

                <input 
                    type="number" 
                    id="votos-${index}" 
                    value="${c.votos}" 
                    min="0"
                >

                <button onclick="asignarVotos(${index})">
                    Asignar votos
                </button>
            </div>
            
        `;


    });

    mostrarGanador();
    totalVotos();
}

function mostrarGanador() {
    const resultado = document.getElementById("resultado");

    if (!resultado) return;

    if (candidatos.length === 0) {
        resultado.textContent = "";
        return;
    }

    let maxVotos = Math.max(...candidatos.map(c => c.votos));
    let ganadores = candidatos.filter(c => c.votos === maxVotos);

    if (maxVotos === 0) {
        resultado.textContent = "Aún no hay votos";
    } else if (ganadores.length === 1) {
        resultado.textContent = `🏆 Ganador: ${ganadores[0].nombre} (${maxVotos} votos)`;
    } else {
        const nombres = ganadores.map(g => g.nombre).join(", ");
        resultado.textContent = `🤝 Empate entre: ${nombres} (${maxVotos} votos)`;
    }
}

function totalVotos() {
    const total = candidatos.reduce((sum, c) => sum + c.votos, 0);
    document.getElementById("totalVotos").textContent = `Total de votos: ${total}`;
}

function reiniciar() {
    candidatos.forEach(c => c.votos = 0);
    mostrarCandidatos();
}
mostrarCandidatos();