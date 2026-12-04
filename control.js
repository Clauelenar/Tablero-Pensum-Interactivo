

const periodo = document.getElementById("periodo"); // Esto busca el periodo seleccionado
const programa = document.getElementById("programa");


// Esto despliga la lista de opciones de periodos 
Object.keys(programas).forEach(function(codigo) {
    const opcion = document.createElement("option");

    opcion.value = codigo;
    opcion.textContent = codigo;

    programa.appendChild(opcion);
});


let semestres = [];
let materiasVistas = [];
console.log(periodo.value);


// Un listener esta pendiente de que algo cambie
periodo.addEventListener("change", function() {
     crearTablero();
});

programa.addEventListener("change", function() {
     crearTablero();
});



// funcion para crear un semestre




function crearSemestre(periodo) {

    const columna = document.createElement("div");
    columna.classList.add("columna-semestre");

    const semestre = document.createElement("div");
    semestre.classList.add("semestre");

    const titulo = document.createElement("div");
    titulo.classList.add("titulo-semestre");
    titulo.textContent = periodo;

    semestre.appendChild(titulo);

    // NUEVA SECCIÓN: ASIGNATURAS ESPECIALES
    const seccionEspeciales = document.createElement("div");
    seccionEspeciales.classList.add("seccion-especiales");

    

    const contenedorEspeciales = document.createElement("div");
    contenedorEspeciales.classList.add("materias-especiales");

    
    seccionEspeciales.appendChild(contenedorEspeciales);

    semestre.appendChild(seccionEspeciales);

    // CONTENEDOR DE ASIGNATURAS REGULARES
    const contenedorMaterias = document.createElement("div");
    contenedorMaterias.classList.add("materias");

    semestre.appendChild(contenedorMaterias);

    // SECCIÓN DE IDIOMAS
    const seccionIdiomas = document.createElement("div");
    seccionIdiomas.classList.add("seccion-idiomas");

    

    const contenedorIdiomas = document.createElement("div");
    contenedorIdiomas.classList.add("materias-idiomas");

    seccionIdiomas.appendChild(contenedorIdiomas);

    columna.appendChild(semestre);
    columna.appendChild(seccionIdiomas);

    document.getElementById("tablero").appendChild(columna);
}


function obtenerPrerrequisitosFaltantes(codigoMateria) {

    const materias = programas[programa.value];
    const faltantes = new Map();
    const revisados = new Set();

    function revisar(codigo) {

        if (revisados.has(codigo)) return;
        revisados.add(codigo);

        const materia = materias.find(function(m) {
            return m.codigo === codigo;
        });

        if (!materia) {
            throw new Error("Materia no encontrada: " + codigo);
        }

        materia.prerrequisitos.forEach(function(codigoRequisito) {

            const requisito = materias.find(function(m) {
                return m.codigo === codigoRequisito;
            });

            if (!requisito) {
                throw new Error("Prerrequisito no encontrado: " + codigoRequisito);
            }

            if (!materiasVistas.includes(codigoRequisito)) {
                faltantes.set(codigoRequisito, requisito.nombre);
            }

            revisar(codigoRequisito);
        });
    }

    revisar(codigoMateria);

    return [...faltantes.values()];
}

function mostrarAviso(mensaje, elemento = null) {

    const aviso = document.createElement("div");
    aviso.classList.add("aviso-prerrequisitos");

    const titulo = document.createElement("strong");
    titulo.textContent = "Atención";

    const descripcion = document.createElement("p");
    descripcion.textContent = mensaje;

    aviso.appendChild(titulo);
    aviso.appendChild(descripcion);

    // Si el aviso corresponde a una materia,
    // aparece debajo de ella.
    if (elemento) {
        const anterior = elemento.querySelector(".aviso-prerrequisitos");

        if (anterior) anterior.remove();

        elemento.appendChild(aviso);
    } else {
        // Avisos generales, encima del tablero.
        let contenedor = document.getElementById("avisos-tablero");

        if (!contenedor) {
            contenedor = document.createElement("div");
            contenedor.id = "avisos-tablero";

            const tablero = document.getElementById("tablero");
            tablero.parentNode.insertBefore(contenedor, tablero);
        }

        contenedor.replaceChildren(aviso);
    }
	setTimeout(function() {
    	aviso.remove();
	}, 3000);
}



function dibujarFlechasPrerrequisitos() {

    const tablero = document.getElementById("tablero");

    // Eliminar las flechas anteriores
    const svgAnterior = tablero.querySelector(".capa-flechas");
    if (svgAnterior) svgAnterior.remove();

    const ancho = tablero.scrollWidth;
    const alto = tablero.scrollHeight;

    const svgNS = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(svgNS, "svg");
    svg.classList.add("capa-flechas");
    svg.setAttribute("width", ancho);
    svg.setAttribute("height", alto);
    svg.setAttribute("viewBox", `0 0 ${ancho} ${alto}`);

    const defs = document.createElementNS(svgNS, "defs");
    const marcador = document.createElementNS(svgNS, "marker");

    marcador.setAttribute("id", "punta-flecha");
    marcador.setAttribute("markerWidth", "8");
    marcador.setAttribute("markerHeight", "8");
    marcador.setAttribute("refX", "7");
    marcador.setAttribute("refY", "4");
    marcador.setAttribute("orient", "auto");

    const punta = document.createElementNS(svgNS, "path");
    punta.setAttribute("d", "M0,0 L8,4 L0,8 Z");
    punta.setAttribute("fill", "#9793bf");

    marcador.appendChild(punta);
    defs.appendChild(marcador);
    svg.appendChild(defs);

    const rectTablero = tablero.getBoundingClientRect();

    const posiciones = new Map();

    // Identificar las posiciones de las materias
    tablero.querySelectorAll(".materia[data-codigo]").forEach(elemento => {
        posiciones.set(elemento.dataset.codigo, elemento);
    });

    programas[programa.value].forEach(materia => {

        const destino = posiciones.get(materia.codigo);
        if (!destino) return;

        // No dibujar conexiones de asignaturas especiales
        if (
            materia.tipo === "examen_comprehensivo" ||
            materia.tipo === "seminario_carrera" ||
            materia.tipo === "idiomas"
        ) return;

        (materia.prerrequisitos || []).forEach(codigoRequisito => {

            const origen = posiciones.get(codigoRequisito);

            // No dibujar conexiones hacia materias cursadas
            if (!origen) return;

            // No conectar desde asignaturas especiales
            if (
                origen.dataset.tipo === "examen_comprehensivo" ||
                origen.dataset.tipo === "seminario_carrera" ||
                origen.dataset.tipo === "idiomas"
            ) return;

            const rectOrigen = origen.getBoundingClientRect();
            const rectDestino = destino.getBoundingClientRect();

            const x1 = rectOrigen.right - rectTablero.left + tablero.scrollLeft;
            const y1 = rectOrigen.top + rectOrigen.height / 2 -
                       rectTablero.top + tablero.scrollTop;

            const x2 = rectDestino.left - rectTablero.left + tablero.scrollLeft;
            const y2 = rectDestino.top + rectDestino.height / 2 -
                       rectTablero.top + tablero.scrollTop;

            const separacion = Math.max(30, Math.abs(x2 - x1) / 2);

            const curva = document.createElementNS(svgNS, "path");

            curva.setAttribute(
                "d",
                `M ${x1} ${y1}
                 C ${x1 + separacion} ${y1},
                   ${x2 - separacion} ${y2},
                   ${x2} ${y2}`
            );

            curva.setAttribute("fill", "none");
            curva.setAttribute("stroke", "#9793bf");
            curva.setAttribute("stroke-width", "1.5");
            curva.setAttribute("stroke-opacity", "0.8");
            curva.setAttribute("marker-end", "url(#punta-flecha)");

            svg.appendChild(curva);
        });
    });

    tablero.appendChild(svg);
}






function obtenerCorrequisitosFaltantes(codigoMateria) {

    const materias = programas[programa.value];
    const materia = materias.find(m => m.codigo === codigoMateria);

    if (!materia) return [];

    return (materia.correquisitos || [])
        .filter(codigo => !materiasVistas.includes(codigo))
        .map(function(codigo) {
            const requisito = materias.find(m => m.codigo === codigo);
            return requisito ? requisito.nombre : codigo;
        });
}

function siguientePeriodoAcademico(periodoActual) {

    const anio = Number(periodoActual.slice(0, 4));
    const tipo = periodoActual.slice(-2);

    if (tipo === "10" || tipo === "20") {
        return anio + "30";
    }

    return (anio + 1) + "10";
}

function actualizarPeriodosSemestres() {

    if (semestres.length === 0) return;

    // El primer semestre pendiente tendrá el período
    // seleccionado por el usuario.
    let periodoActual = periodo.value;

    semestres.forEach(function(semestre, indice) {

        if (indice === 0) {
            semestre.periodo = periodoActual;
            return;
        }

        // Conservar los períodos intersemestrales 20
        // que el usuario haya insertado.
        if (
            semestre.periodo.endsWith("20") &&
            periodoActual.endsWith("10")
        ) {
            periodoActual = periodoActual.slice(0, 4) + "20";
        } else {
            periodoActual = siguientePeriodoAcademico(periodoActual);
        }

        semestre.periodo = periodoActual;
    });
}

function aprobarSemestre(indiceSemestre) {

    const semestre = semestres[indiceSemestre];
    const materiasDelSemestre = [...semestre.materias];

    if (materiasDelSemestre.length === 0) {
        return;
    }

    // Materias que ya estaban aprobadas y las que
    // se van a aprobar conjuntamente.
    const aprobadas = new Set([
        ...materiasVistas,
        ...materiasDelSemestre.map(m => m.codigo)
    ]);

    const materiasPrograma = programas[programa.value];

    // Validar requisitos antes de aprobar todo.
    const errores = [];

    materiasDelSemestre.forEach(function(materia) {

        const prerrequisitosFaltantes =
            (materia.prerrequisitos || []).filter(function(codigo) {
                return !materiasVistas.includes(codigo);
            });

        const correquisitosFaltantes =
            (materia.correquisitos || []).filter(function(codigo) {
                return !aprobadas.has(codigo);
            });

        const faltantes = [
            ...prerrequisitosFaltantes,
            ...correquisitosFaltantes
        ];

        if (faltantes.length > 0) {
            const nombres = faltantes.map(function(codigo) {
                const requisito = materiasPrograma.find(
                    m => m.codigo === codigo
                );
                return requisito ? requisito.nombre : codigo;
            });

            errores.push(
                materia.nombre + ": " + nombres.join(", ")
            );
        }
    });

    if (errores.length > 0) {
        mostrarAviso(
            "No se puede aprobar el semestre completo. " +
            "Hay requisitos pendientes:\n• " +
            errores.join("\n• ")
        );
        return;
    }

    
	// Aprobar todas las materias.
	materiasVistas = [...aprobadas];

	// Eliminar físicamente el semestre aprobado.
	semestres.splice(indiceSemestre, 1);

	// Recalcular los períodos de los semestres restantes.
	actualizarPeriodosSemestres();

	// Actualizar la interfaz.
	renderizarTablero();
	renderizarMateriasCursadas();

}

function renderizarTablero() {

    document.getElementById("tablero").innerHTML = "";

    semestres.forEach(function(semestre, i) {
        crearSemestre(semestre.periodo);
		const botonEliminar = document.createElement("button");
		botonEliminar.textContent = "x";
		botonEliminar.classList.add("boton-eliminar-semestre");
		botonEliminar.title = "Eliminar semestre";

		botonEliminar.addEventListener("click", function() {
			eliminarSemestre(i);
		});

		// Colocar el botón dentro del semestre
		const cajasSemestre = document.querySelectorAll("#tablero .semestre");
		cajasSemestre[i].appendChild(botonEliminar);

		
		const etiquetaAprobar = document.createElement("label");
		etiquetaAprobar.classList.add("aprobar-semestre");

		const checkboxSemestre = document.createElement("input");
		checkboxSemestre.type = "checkbox";
		checkboxSemestre.disabled = semestre.materias.length === 0;

		const textoAprobar = document.createElement("span");
		textoAprobar.textContent = "Aprobar todo";

		checkboxSemestre.addEventListener("change", function() {

			if (checkboxSemestre.checked) {
				aprobarSemestre(i);
			}
		});

		etiquetaAprobar.appendChild(checkboxSemestre);
		etiquetaAprobar.appendChild(textoAprobar);

		cajasSemestre[i].appendChild(etiquetaAprobar);

		const cajaMaterias = cajasSemestre[i].querySelector(".materias");
        const cajaEspeciales = cajasSemestre[i].querySelector(".materias-especiales");
		const cajaIdiomas = cajasSemestre[i]
		.closest(".columna-semestre")
		.querySelector(".materias-idiomas");
		const creditos = creditosSemestre(i);

		const contador = document.createElement("div");
		contador.classList.add("contador-creditos");

		const tipoPeriodo = semestre.periodo.slice(-2);
		let texto;

		if (tipoPeriodo === "20") {

			const cantidadMaterias = semestre.materias.length;

			texto = cantidadMaterias + "/2 materias · " +
					creditos + " cr";

		} else {

			texto = creditos + " cr";

			if (creditos > 17) {
    			texto += " +" + (creditos - 17) + " cr extra";
			}
		}

		contador.textContent = texto;
		cajasSemestre[i].insertBefore(contador, cajaMaterias);
		// Permitir soltar materias en este semestre
		// Permitir soltar materias en todo el recuadro del semestre
		cajasSemestre[i].addEventListener("dragover", function(event) {
			event.preventDefault();
		});

		[cajasSemestre[i], cajaIdiomas].forEach(function(zona) {
    		zona.addEventListener("drop", function(event) {
				event.preventDefault();

				const codigo = event.dataTransfer.getData("text/plain");

				// Buscar la materia y su semestre de origen
				let materiaMovida = null;
				let indiceOrigen = -1;

				semestres.forEach(function(s, indice) {
					const encontrada = s.materias.find(function(m) {
						return m.codigo === codigo;
					});

					if (encontrada) {
						materiaMovida = encontrada;
						indiceOrigen = indice;
					}
				});

				if (!materiaMovida || indiceOrigen === -1 || indiceOrigen === i) {
					return;
				}

				// Comprobar que sus prerrequisitos estén antes del destino
				
				// 1. Verificar prerrequisitos y correquisitos,
				// incluyendo las materias dependientes.
				const requisitosValidos = movimientoRespetaRequisitos(
					materiaMovida,
					indiceOrigen,
					i
				);

				// 2. Verificar oferta académica.
				const disponible = materiaDisponible(materiaMovida, i);

				// 3. Verificar límite de créditos o materias.
					const capacidadValida = cabeEnSemestre(materiaMovida, i);

					// 4. Identificar los motivos de rechazo.
					const motivos = [];

					if (!requisitosValidos) {
						motivos.push("prerrequisitos o correquisitos");
					}

					if (!disponible) {
						motivos.push("la asignatura no se oferta en este período");
					}

					if (!capacidadValida) {
						motivos.push("límite de créditos o materias");
					}

					// 5. Bloquear el movimiento si falla alguna condición.
					if (motivos.length > 0) {

						mostrarAviso(
							"No puedes mover " + materiaMovida.nombre +
							" a " + semestres[i].periodo +
							". Revisa: " + motivos.join(", ") + "."
						);

						return;
					}

				

				

				// Mover la materia
				semestres[indiceOrigen].materias =
					semestres[indiceOrigen].materias.filter(function(m) {
						return m.codigo !== codigo;
					});

				semestres[i].materias.push(materiaMovida);

				renderizarTablero();
			});
		});
		cajaIdiomas.addEventListener("dragover", function(event) {
			event.preventDefault();
		});
		semestre.materias.forEach(function(materia) {
    		const materiaVisual = document.createElement("div");
    		materiaVisual.classList.add("materia");
			materiaVisual.dataset.tipo = materia.tipo;
			materiaVisual.dataset.codigo = materia.codigo;
			materiaVisual.draggable = true;

			materiaVisual.addEventListener("dragstart", function(event) {
				event.dataTransfer.setData("text/plain", materia.codigo);
			});
			const checkbox = document.createElement("input");
			checkbox.type = "checkbox";
			checkbox.checked = materiasVistas.includes(materia.codigo);

			checkbox.addEventListener("change", function() {

    			if (checkbox.checked) {
        			// Primero verificar los prerrequisitos
					const faltantes = obtenerPrerrequisitosFaltantes(materia.codigo);
					if (faltantes.length > 0) {

						checkbox.checked = false;

						mostrarAviso(
							"Para marcar " + materia.nombre +
							" como cursada, primero debes aprobar:\n• " +
							faltantes.join("\n• "),
							materiaVisual
						);

					return;
					}

					
					const correquisitosFaltantes =
						obtenerCorrequisitosFaltantes(materia.codigo);

					if (correquisitosFaltantes.length > 0) {

						checkbox.checked = false;

						mostrarAviso(
							"Para registrar " + materia.nombre +
							" como aprobada, debes registrar también " +
							"la aprobación de sus correquisitos:\n• " +
							correquisitosFaltantes.join("\n• "),
							materiaVisual
						);

						return;
					}

					// Registrar la materia solo si cumple los requisitos
					if (!materiasVistas.includes(materia.codigo)) {
						materiasVistas.push(materia.codigo);
					}
					
    			} else {
        			materiasVistas = materiasVistas.filter(function(codigo) {
            			return codigo !== materia.codigo;
        			});
   				}

    			console.log("Materias vistas:", materiasVistas);

				// Quitar la materia del semestre donde estaba
				semestre.materias = semestre.materias.filter(function(m) {
    			return m.codigo !== materia.codigo;
				});

				// Actualizar el tablero sin reconstruirlo
				renderizarTablero();
				renderizarMateriasCursadas();
			});




			// Encabezado de la tarjeta
			const encabezado = document.createElement("div");
			encabezado.classList.add("materia-encabezado");

			const nombreMateria = document.createElement("span");
			nombreMateria.classList.add("materia-nombre");
			nombreMateria.textContent = materia.nombre;

			encabezado.appendChild(checkbox);
			encabezado.appendChild(nombreMateria);

			// Información inferior: código y créditos
			const detalles = document.createElement("div");
			detalles.classList.add("materia-detalles");

			const codigoMateria = document.createElement("span");
			codigoMateria.textContent = materia.codigo;

			const creditosMateria = document.createElement("span");
			creditosMateria.textContent =
				materia.creditos === 1
					? "1 cr"
					: materia.creditos + " cr";

			detalles.appendChild(codigoMateria);
			detalles.appendChild(creditosMateria);

			// Construir la tarjeta
			materiaVisual.appendChild(encabezado);
			materiaVisual.appendChild(detalles);

			if (materia.tipo === "idiomas") {

                cajaIdiomas.appendChild(materiaVisual);

            } else if (
                materia.tipo === "examen_comprehensivo" ||
                materia.tipo === "seminario_carrera"
            ) {

                cajaEspeciales.appendChild(materiaVisual);

            } else {

                cajaMaterias.appendChild(materiaVisual);

            }
		});
		if (i < semestres.length - 1) {

			const boton = document.createElement("button");
			boton.textContent = "+";
			boton.classList.add("boton-insertar-semestre");
			boton.title = "Insertar semestre";

			boton.addEventListener("click", function() {
				insertarSemestre(i);
			});

			document.getElementById("tablero").appendChild(boton);
		}
    });
	requestAnimationFrame(dibujarFlechasPrerrequisitos);
}
function renderizarMateriasCursadas() {

    const contenedor = document.getElementById("materias-cursadas");
    contenedor.innerHTML = "";
	const materias = [...programas[programa.value]];

	let semestreAnterior = null;
	let columnaActual = null;
	materias.sort(function(a, b) {
    return a.semestre_sugerido - b.semestre_sugerido;
	});

    materias.forEach(function(materia) {

        if (materiasVistas.includes(materia.codigo)) {
			if (materia.semestre_sugerido !== semestreAnterior) {

    			const titulo = document.createElement("h3");
    			titulo.textContent = "Semestre " + materia.semestre_sugerido;

    			
				columnaActual = document.createElement("div");
				columnaActual.classList.add("columna-cursadas");

				columnaActual.appendChild(titulo);
				contenedor.appendChild(columnaActual);

    			semestreAnterior = materia.semestre_sugerido;
			}
            const materiaVisual = document.createElement("div");
            materiaVisual.classList.add("materia");

            const checkbox = document.createElement("input");
			checkbox.type = "checkbox";
			checkbox.checked = true;

			
			checkbox.addEventListener("change", function() {

				// 1. Impedir desmarcar si hay dependientes cursadas
				const dependientes = obtenerTodosLosDependientes(materia.codigo);

				const hayDependientesCursadas = dependientes.some(function(codigo) {
					return materiasVistas.includes(codigo);
				});

				if (hayDependientesCursadas) {

					checkbox.checked = true;

					const nombresDependientes = programas[programa.value]
						.filter(function(m) {
							return dependientes.includes(m.codigo) &&
								materiasVistas.includes(m.codigo);
						})
						.map(function(m) {
							return m.nombre;
						});

					mostrarAviso(
						"No puedes desmarcar " + materia.nombre +
						" porque estas materias dependen de ella y están cursadas:\n• " +
						nombresDependientes.join("\n• "),
						materiaVisual
					);

					return;
				}

				// 2. Encontrar la primera dependiente pendiente en el tablero
				let limite = semestres.length;

				semestres.forEach(function(semestre, indice) {
					const contieneDependiente = semestre.materias.some(function(m) {
						return dependientes.includes(m.codigo);
					});

					if (contieneDependiente) {
						limite = Math.min(limite, indice);
					}
				});

				// 3. Buscar una ubicación anterior a las dependientes
				let indiceDestino = -1;

				for (let i = 0; i < limite; i++) {
					if (
						prerrequisitosCumplidos(materia, i) &&
						cabeEnSemestre(materia, i) &&
						materiaDisponible(materia, i)
					) {
						indiceDestino = i;
						break;
					}
				}

				// 4. Cancelar sin modificar el tablero si no hay espacio
				if (indiceDestino === -1) {

					checkbox.checked = true;

					mostrarAviso(
						"No es posible devolver " + materia.nombre +
						" al tablero porque no existe un semestre disponible " +
						"que cumpla con los prerrequisitos, la oferta académica " +
						"y el límite de créditos.\n\n" +
						"Puedes reorganizar manualmente las materias pendientes " +
						"para liberar espacio e intentarlo nuevamente.",
						materiaVisual
					);

					return;
				}

				// 5. Devolver la materia y actualizar la pantalla
				materiasVistas = materiasVistas.filter(function(codigo) {
					return codigo !== materia.codigo;
				});

				semestres[indiceDestino].materias.push(materia);

				renderizarTablero();
				renderizarMateriasCursadas();
			});


			materiaVisual.appendChild(checkbox);
			materiaVisual.appendChild(document.createTextNode(" " + materia.nombre));

			columnaActual.appendChild(materiaVisual);
        }
    });
	actualizarResumenCreditos();
}


function obtenerDependientes(codigoMateria) {

    const materias = programas[programa.value];

    return materias.filter(function(materia) {
        return (
            (materia.prerrequisitos || []).includes(codigoMateria) ||
            (materia.correquisitos || []).includes(codigoMateria)
        );
    });
}
function obtenerTodosLosDependientes(codigoMateria) {

    const encontrados = new Set();

    function buscar(codigo) {

        const dependientes = obtenerDependientes(codigo);

        dependientes.forEach(function(materia) {

            if (!encontrados.has(materia.codigo)) {

                encontrados.add(materia.codigo);

                buscar(materia.codigo);
            }
        });
    }

    buscar(codigoMateria);

    return [...encontrados];
}
function longitudCadena(codigoMateria) {

    const dependientes = obtenerDependientes(codigoMateria);

    if (dependientes.length === 0) {
        return 0;
    }

    const longitudes = dependientes.map(function(materia) {
        return 1 + longitudCadena(materia.codigo);
    });

    return Math.max(...longitudes);
}

function primerSemestrePosible(materia) {

    for (let i = 0; i < semestres.length; i++) {

        if (
            requisitosCumplidos(materia, i) &&
            materiaDisponible(materia, i)
        ) {
            return i;
        }
    }

    return -1;
}
function ordenarPorPrerrequisitos() {

    const materias = programas[programa.value];
    const ordenadas = [];
    const procesadas = new Set();
    const visitando = new Set();

    function procesar(materia) {

        if (procesadas.has(materia.codigo)) {
            return;
        }

        if (visitando.has(materia.codigo)) {
            throw new Error("Existe un ciclo de prerrequisitos");
        }

        visitando.add(materia.codigo);

        materia.prerrequisitos.forEach(function(codigo) {

            const requisito = materias.find(function(m) {
                return m.codigo === codigo;
            });

            if (!requisito) {
                throw new Error("Prerrequisito no encontrado: " + codigo);
            }

            procesar(requisito);
        });

        visitando.delete(materia.codigo);
        procesadas.add(materia.codigo);
        ordenadas.push(materia);
    }

    materias.forEach(procesar);

    return ordenadas;
}

function prerrequisitosCumplidos(materia, indiceDestino) {

    const codigosAnteriores = [];

    for (let i = 0; i < indiceDestino; i++) {
        semestres[i].materias.forEach(function(m) {
            codigosAnteriores.push(m.codigo);
        });
    }

    return (materia.prerrequisitos || []).every(function(codigo) {
        return materiasVistas.includes(codigo) ||
               codigosAnteriores.includes(codigo);
    });
}


function correquisitosCumplidos(materia, indiceDestino) {

    const codigosPermitidos = [];

    // Se admiten materias del mismo semestre
    // y de todos los semestres anteriores.
    for (let i = 0; i <= indiceDestino; i++) {
        semestres[i].materias.forEach(function(m) {
            codigosPermitidos.push(m.codigo);
        });
    }

    return (materia.correquisitos || []).every(function(codigo) {
        return materiasVistas.includes(codigo) ||
               codigosPermitidos.includes(codigo);
    });
}


function requisitosCumplidos(materia, indiceDestino) {
    return (
        prerrequisitosCumplidos(materia, indiceDestino) &&
        correquisitosCumplidos(materia, indiceDestino)
    );
}



function movimientoRespetaRequisitos(materia, indiceOrigen, indiceDestino) {

    // Copia de la distribución actual
    const copia = semestres.map(function(s) {
        return {
            periodo: s.periodo,
            materias: [...s.materias]
        };
    });

    // Simular el movimiento
    copia[indiceOrigen].materias =
        copia[indiceOrigen].materias.filter(
            m => m.codigo !== materia.codigo
        );

    copia[indiceDestino].materias.push(materia);

    // Obtener los requisitos incumplidos de una distribución
    function obtenerIncumplimientos(distribucion) {

        const errores = new Set();

        distribucion.forEach(function(semestre, indice) {

            semestre.materias.forEach(function(m) {

                const anteriores = distribucion
                    .slice(0, indice)
                    .flatMap(s => s.materias.map(x => x.codigo));

                const hastaActual = distribucion
                    .slice(0, indice + 1)
                    .flatMap(s => s.materias.map(x => x.codigo));

                (m.prerrequisitos || []).forEach(function(codigo) {
                    if (
                        !materiasVistas.includes(codigo) &&
                        !anteriores.includes(codigo)
                    ) {
                        errores.add(m.codigo + ":P:" + codigo);
                    }
                });

                (m.correquisitos || []).forEach(function(codigo) {
                    if (
                        !materiasVistas.includes(codigo) &&
                        !hastaActual.includes(codigo)
                    ) {
                        errores.add(m.codigo + ":C:" + codigo);
                    }
                });
            });
        });

        return errores;
    }

    const erroresAntes = obtenerIncumplimientos(semestres);
    const erroresDespues = obtenerIncumplimientos(copia);

    // La materia movida debe cumplir todos sus requisitos.
    const errorMateriaMovida = [...erroresDespues].some(
        error => error.startsWith(materia.codigo + ":")
    );

    if (errorMateriaMovida) {
        return false;
    }

    // No permitir incumplimientos nuevos.
    return [...erroresDespues].every(
        error => erroresAntes.has(error)
    );
}



function creditosSemestre(indice) {

    return semestres[indice].materias.reduce(function(total, materia) {
        return total + materia.creditos;
    }, 0);

}
function cabeEnSemestre(materia, indice) {

    const tipo = semestres[indice].periodo.slice(-2);

    if (tipo === "20") {
        return semestres[indice].materias.length < 2;
    }

    return creditosSemestre(indice) + materia.creditos <= 21;
}

function materiaDisponible(materia, indice) {

    const tipoPeriodo = semestres[indice].periodo.slice(-2);

    return materia.periodos_ofertados.includes(tipoPeriodo);
}
function buscarSemestreDisponible(materia, indiceInicio) {

    for (let i = indiceInicio; i < semestres.length; i++) {

        if (
            requisitosCumplidos(materia, i) &&
            cabeEnSemestre(materia, i)&&
    		materiaDisponible(materia, i)
        ) {
            return i;
        }
    }

    return -1;
}

function ubicarMateria(materia, indiceInicio) {

    let indice = buscarSemestreDisponible(materia, indiceInicio);

    if (indice === -1) {
        return false;
    }

    semestres[indice].materias.push(materia);

    return true;
}
function reubicarMateria(materia, indiceOrigen) {

    return ubicarMateria(materia, indiceOrigen);

}

function tableroRespetaRequisitos() {

    return semestres.every(function(semestre, indice) {
        return semestre.materias.every(function(materia) {
            return requisitosCumplidos(materia, indice);
        });
    });
}


function eliminarSemestre(posicion) {

    const semestre = semestres[posicion];

    // Solo permitir eliminar semestres vacíos
    if (semestre.materias.length > 0) {
        mostrarAviso(
            "No puedes eliminar el período " +
            semestre.periodo +
            " porque todavía contiene asignaturas. " +
            "Primero debes cursarlas o reubicarlas."
        );
        return;
    }

    // Eliminar el semestre del arreglo
    semestres.splice(posicion, 1);

    // Actualizar el tablero
    renderizarTablero();
}


function crearSemestreFinal() {

    const ultimo = semestres[semestres.length - 1];
    const anio = parseInt(ultimo.periodo.substring(0, 4));
    const tipo = ultimo.periodo.slice(-2);

    let nuevoPeriodo;

    if (tipo === "10" || tipo === "20") {
        nuevoPeriodo = anio + "30";
    } else {
        nuevoPeriodo = (anio + 1) + "10";
    }

    semestres.push({
        periodo: nuevoPeriodo,
        materias: []
    });

    return semestres.length - 1;
}

function insertarSemestre(posicion) {
    	const anterior = semestres[posicion];
    	const siguiente = semestres[posicion + 1];
	const tipoAnterior = anterior.periodo.slice(-2);

	if (tipoAnterior === "10") {
    		const anio = anterior.periodo.substring(0, 4);
    		const nuevoPeriodo = anio + "20";
		if (semestres.some(semestre => semestre.periodo === nuevoPeriodo)) {
    			return;
			}
		const nuevoSemestre = {
    			periodo: nuevoPeriodo,
   			materias: []
			};

		semestres.splice(posicion + 1, 0, nuevoSemestre);
		renderizarTablero();
   		console.log("Nuevo periodo:", nuevoPeriodo);
		}else if (tipoAnterior === "30") {

    			const anioSiguiente = parseInt(anterior.periodo.substring(0, 4)) + 1;
   	 		const nuevoPeriodo = anioSiguiente + "10";

    			const nuevoSemestre = {
        			periodo: nuevoPeriodo,
        			materias: []
    			};

    			semestres.splice(posicion + 1, 0, nuevoSemestre);
			for (let j = posicion + 2; j < semestres.length; j++) {

    				const anterior = semestres[j - 1].periodo;

    				let anio = parseInt(anterior.substring(0, 4));
    				let tipo = anterior.slice(-2);

    				if (tipo === "10") {
        				semestres[j].periodo = anio + "30";
    				} else {
        				semestres[j].periodo = (anio + 1) + "10";
    					}
				}
    			renderizarTablero();
		}else if (tipoAnterior === "20") {
			const anio = anterior.periodo.substring(0, 4);
    			const nuevoPeriodo = anio + "30";

    			const nuevoSemestre = {
        			periodo: nuevoPeriodo,
        			materias: []
    			};

    			semestres.splice(posicion + 1, 0, nuevoSemestre);

    			// Desplazar todos los semestres posteriores
    			for (let j = posicion + 2; j < semestres.length; j++) {

        			const periodoAnterior = semestres[j - 1].periodo;

        			let anio = parseInt(periodoAnterior.substring(0, 4));
        			let tipo = periodoAnterior.slice(-2);

        			if (tipo === "10") {
            				semestres[j].periodo = anio + "30";
        				} else {
            					semestres[j].periodo = (anio + 1) + "10";
        					}
    					}

    				renderizarTablero();
    			
			}
		

    	console.log("Anterior:", anterior.periodo);
    	console.log("Siguiente:", siguiente.periodo);
	}


function crearTablero() {

	document.getElementById("tablero").innerHTML = "";
    	semestres = [];

	let anio = parseInt(periodo.value.substring(0, 4));
	let tipo = parseInt(periodo.value.substring(4, 6));




	for (let i = 0; i < 10; i++) {
		let periodoActual = anio.toString() + tipo.toString().padStart(2, "0");
	
		// Guardamos el semestre
		let semestreDatos = {
        		periodo: periodoActual,
       	 		materias: []
   		 };

    	semestres.push(semestreDatos);
    	
    		if (tipo === 10) {
       			tipo = 30;
    			} else {
  			tipo = 10;
 	 		anio++;
			}
  	}

	const materias = programas[programa.value];

	materias.forEach(function(materia) {

    if (materiasVistas.includes(materia.codigo)) {
        return;
    }

    let indice = materia.semestre_sugerido - 1;
    semestres[indice].materias.push(materia);


	});

	renderizarTablero();
	renderizarMateriasCursadas();
}

crearTablero();




