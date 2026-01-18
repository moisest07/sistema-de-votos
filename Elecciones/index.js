let candidatos = [];

function agregarCandidato() {
    const nombre = document.getElementById("nombreCandidato").value.trim();

    if (nombre === "") {
        alert("Escribe un nombre");
        return;
    }

    candidatos.push({ nombre, votos: 0 });
    document.getElementById("nombreCandidato").value = "";
    mostrarCandidatos();
}

function votar(index) {
    candidatos[index].votos++;
    mostrarCandidatos();
}

function mostrarCandidatos() {
    const contenedor = document.getElementById("listaCandidatos");
    contenedor.innerHTML = "";

    candidatos.forEach((c, index) => {
        contenedor.innerHTML += `
            <div class="card">
                <h2>${c.nombre}</h2>
                <p class="votos">${c.votos}</p>
                <button onclick="votar(${index})">Votar</button>
            </div>
        `;
    });

    mostrarGanador();
    totalVotos();

    
}


function abrirTop7() {
    const top7 = [...candidatos]
        .sort((a, b) => b.votos - a.votos)
        .slice(0, 8);

    let contenido = `
        <html>
        <head>
            <title>Top 7</title>
            <style>
                body {
                    font-family: Arial;
                    background: #5fa8d3;
                    text-align: center;
                    padding: 30px;
                }
                h1 {
                    margin-bottom: 20px;
                    padding-bottom: 10px;
                    background: #145374;
                    color: #fff;
                    border-radius: 10px;
                }
                p {
                    font-size: 25px;
                    background: #fff;
                    margin: 10px auto;
                    padding: 10px;
                    border-radius: 5px;
                    width: 300px;
                }
            </style>
        </head>
        <body>
            <h1>🏅 Top 8 con más votos 🏅</h1>
            
    `;

    if (top7.length === 0) {
        contenido += "<p>No hay datos</p>";
    } else {
        top7.forEach((c, i) => {
            contenido += `<p>${i + 1}. <strong>${c.nombre}</strong> = ${c.votos} votos</p>`;
        });
    }

    contenido += `
        </body>
        </html>
    `;

    const nuevaVentana = window.open("", "_blank");
    nuevaVentana.document.write(contenido);
    nuevaVentana.document.close();
}

function cerrarTop7() {
    document.getElementById("modalTop7").style.display = "none";
}



function mostrarGanador() {
    const resultado = document.getElementById("resultado");
  

    if (candidatos.length === 0) {
        resultado.textContent = "";
        return;
    }

    let maxVotos = Math.max(...candidatos.map(c => c.votos));
    let ganadores = candidatos.filter(c => c.votos === maxVotos);

}



function totalVotos() {
    const total = candidatos.reduce((sum, c) => sum + c.votos, 0);
    document.getElementById("totalVotos").textContent = `Total de votos: ${total}`;
}

function reiniciar() {
    candidatos.forEach(c => c.votos = 0);
    mostrarCandidatos();
}
