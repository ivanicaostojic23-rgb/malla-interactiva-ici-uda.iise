const materias = [
     { "id": 1, "name": "ÁLGEBRA I", "code": "CB11215", "lvl": 101, "year": 1, "pre": [], "sct": 7, "cat": "GENERAL" },
  { "id": 2, "name": "INTRODUCCIÓN A LAS CIENCIAS", "code": "CB11315", "lvl": 101, "year": 1, "pre": [], "sct": 4, "cat": "GENERAL" },
  { "id": 3, "name": "MATEMÁTICA", "code": "CB11115", "lvl": 101, "year": 1, "pre": [], "sct": 4, "cat": "GENERAL" },
  { "id": 4, "name": "TEORÍA DE SISTEMAS", "code": "IN11415", "lvl": 101, "year": 1, "pre": [], "sct": 6, "cat": "ESPECIALIDAD" },
  { "id": 5, "name": "INTROD. ING. INDUSTRIAL", "code": "IN11515", "lvl": 101, "year": 1, "pre": [], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 6, "name": "OPTATIVO I", "code": "IN11615", "lvl": 101, "year": 1, "pre": [], "sct": 3, "cat": "OPTATIVA" },
  { "id": 7, "name": "ÁLGEBRA II", "code": "CB12215", "lvl": 102, "year": 1, "pre": ["CB11215"], "sct": 5, "cat": "GENERAL" },
  { "id": 8, "name": "QUÍMICA GENERAL", "code": "CB12315", "lvl": 102, "year": 1, "pre": ["CB11315"], "sct": 7, "cat": "GENERAL" },
  { "id": 9, "name": "CÁLCULO I", "code": "CB12115", "lvl": 102, "year": 1, "pre": ["CB11115"], "sct": 6, "cat": "GENERAL" },
  { "id": 10, "name": "PROG. Y ALGORITMO", "code": "LI12415", "lvl": 102, "year": 1, "pre": [], "sct": 6, "cat": "GENERAL" },
  { "id": 11, "name": "ADMIN. DE EMPRESAS", "code": "LI41315", "lvl": 102, "year": 1, "pre": [], "sct": 5, "cat": "GENERAL" },
  { "id": 12, "name": "COMUNICACIÓN EFECTIVA", "code": "IN12615", "lvl": 102, "year": 1, "pre": [], "sct": 2, "cat": "GENERAL" },
  { "id": 13, "name": "DIBUJO DE INGENIERÍA", "code": "LI21215", "lvl": 201, "year": 2, "pre": ["CB12215", "CB11315", "CB12115"], "sct": 5, "cat": "GENERAL" },
  { "id": 14, "name": "FÍSICA I", "code": "CB21315", "lvl": 201, "year": 2, "pre": ["CB12215", "CB11315", "CB12115"], "sct": 7, "cat": "GENERAL" },
  { "id": 15, "name": "CÁLCULO II", "code": "CB21115", "lvl": 201, "year": 2, "pre": ["CB12115", "CB11215"], "sct": 5, "cat": "GENERAL" },
  { "id": 16, "name": "PROGRAMACIÓN  INDUSTRIAL", "code": "IN21415", "lvl": 201, "year": 2, "pre": ["LI12415"], "sct": 6, "cat": "ESPECIALIDAD" },
  { "id": 17, "name": "ANÁLISIS Y DISEÑO DE SISTEMAS", "code": "IN21515", "lvl": 201, "year": 2, "pre": ["LI12415"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 18, "name": "OPTATIVO II", "code": "IN21615", "lvl": 201, "year": 2, "pre": [], "sct": 2, "cat": "OPTATIVA" },
  { "id": 19, "name": "DISEÑO EN CAD - CAM", "code": "IN22115", "lvl": 202, "year": 2, "pre": ["LI21215"], "sct": 6, "cat": "ESPECIALIDAD" },
  { "id": 20, "name": "FÍSICA II", "code": "CB22315", "lvl": 202, "year": 2, "pre": ["CB21315","CB22115"], "sct": 6, "cat": "GENERAL" },
  { "id": 21, "name": "CÁLCULO III", "code": "CB22115", "lvl": 202, "year": 2, "pre": ["CB12215","CB21115"], "sct": 6, "cat": "GENERAL" },
  { "id": 22, "name": "ESTRUCTURA Y BASE DE DATOS", "code": "IN22415", "lvl": 202, "year": 2, "pre": ["IN21415"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 23, "name": "INTRODUCCIÓN A LA ECONOMIA", "code": "LI31215", "lvl": 202, "year": 2, "pre": [], "sct": 5, "cat": "GENERAL" },
  { "id": 24, "name": "OPTATIVO III", "code": "IN22615", "lvl": 202, "year": 2, "pre": [], "sct": 2, "cat": "OPTATIVA" },
  { "id": 25, "name": "TERMODINÁMICA", "code": "LI31115", "lvl": 301, "year": 3, "pre": ["CB12115", "CB12315"], "sct": 5, "cat": "GENERAL" },
  { "id": 26, "name": "FÍSICA III", "code": "CB31315", "lvl": 301, "year": 3, "pre": ["CB22315"], "sct": 6, "cat": "GENERAL" },
  { "id": 27, "name": "ECUACIONES DIFERENCIALES Y ÁLGEBRA LINEAL", "code": "CB22215", "lvl": 301, "year": 3, "pre": ["CB21115", "CB12215"], "sct": 5, "cat": "GENERAL" },
  { "id": 28, "name": "ESTADÍSTICA APLICADA", "code": "CB32215", "lvl": 301, "year": 3, "pre": ["CB22115"], "sct": 5, "cat": "GENERAL" },
  { "id": 29, "name": "SIMULACIÓN PROCESOS DISCRETOS", "code": "IN31515", "lvl": 301, "year": 3, "pre": ["IN21515"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 30, "name": "INGLÉS I", "code": "IN31615", "lvl": 301, "year": 3, "pre": [], "sct": 3, "cat": "GENERAL" },
  { "id": 31, "name": "RESISTENCIA DE MATERIALES", "code": "LI32315", "lvl": 302, "year": 3, "pre": ["CB21315"], "sct": 5, "cat": "GENERAL" },
  { "id": 32, "name": "ELECTROTECNIA", "code": "IN32215", "lvl": 302, "year": 3, "pre": ["CB31315"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 33, "name": "SISTEMAS DINÁMICOS", "code": "IN32315", "lvl": 302, "year": 3, "pre": ["CB22215"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 34, "name": "ESTADÍSTICA APLICADA II", "code": "IN32415", "lvl": 302, "year": 3, "pre": ["CB32215"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 35, "name": "MÉTODOS NUMERICOS", "code": "LI32115", "lvl": 302, "year": 3, "pre": ["CB22215"], "sct": 5, "cat": "GENERAL" },
  { "id": 36, "name": "INGLÉS II", "code": "IN32615", "lvl": 302, "year": 3, "pre": ["IN31615"], "sct": 3, "cat": "GENERAL" },
  { "id": 37, "name": "ÉTICA PROFESIONAL", "code": "IN32715", "lvl": 302, "year": 3, "pre": [], "sct": 3, "cat": "ESPECIALIDAD" },
  { "id": 38, "name": "MECÁNICA DE FLUIDOS", "code": "LI41115", "lvl": 401, "year": 4, "pre": ["LI31115"], "sct": 7, "cat": "GENERAL" },
  { "id": 39, "name": "INGENIERÍA DE CONTROL", "code": "IN41215", "lvl": 401, "year": 4, "pre": ["IN32215"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 40, "name": "SIMULACIÓN DE PROCESOS DINÁMICOS", "code": "IN41315", "lvl": 401, "year": 4, "pre": ["IN32315"], "sct": 3, "cat": "ESPECIALIDAD" },
  { "id": 41, "name": "ORGANIZACIÓN INDUSTRIAL", "code": "IN41415", "lvl": 401, "year": 4, "pre": ["IN41715"], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 42, "name": "INVESTIGACIÓN OPERATIVA", "code": "LI41215", "lvl": 401, "year": 4, "pre": ["CB32215"], "sct": 5, "cat": "GENERAL" },
  { "id": 43, "name": "INGLÉS III", "code": "IN41615", "lvl": 401, "year": 4, "pre": ["IN32615"], "sct": 3, "cat": "GENERAL" },
  { "id": 44, "name": "ANÁLISIS DEL  ENTORNO INDUSTRIAL", "code": "IN41715", "lvl": 401, "year": 4, "pre": [], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 45, "name": "PROCESOS INDUSTRIALES", "code": "IN42115", "lvl": 402, "year": 4, "pre": ["LI41115"], "sct": 6, "cat": "ESPECIALIDAD" },
  { "id": 46, "name": "GESTIÓN AMBIENTAL", "code": "LI42115", "lvl": 402, "year": 4, "pre": ["LI32315", "LI32115"], "sct": 5, "cat": "GENERAL" },
  { "id": 47, "name": "GESTIÓN DEL MANTENIMIENTO", "code": "IN42315", "lvl": 402, "year": 4, "pre": [], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 48, "name": "GESTIÓN DE LA HIGIENE Y SEGURIDAD", "code": "IN42415", "lvl": 402, "year": 4, "pre": [], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 49, "name": "INVESTIGACIÓN OPERATIVA II", "code": "IN42515", "lvl": 402, "year": 4, "pre": ["LI41215"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 50, "name": "INGLÉS IV", "code": "IN42615", "lvl": 402, "year": 4, "pre": ["IN41615"], "sct": 3, "cat": "GENERAL" },
  { "id": 51, "name": "LABORATORIO DE SIMULACIÓN DE PROCESOS INDUSTRIALES", "code": "IN51115", "lvl": 501, "year": 5, "pre": ["IN42115", "LI32315"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 52, "name": "GESTIÓN DE OPERACIONES I", "code": "IN51215", "lvl": 501, "year": 5, "pre": ["IN32415"], "sct": 6, "cat": "ESPECIALIDAD" },
  { "id": 53, "name": "CONTABILIDAD FINANCIERA", "code": "IN51315", "lvl": 501, "year": 5, "pre": ["IN41415"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 54, "name": "APLICACIÓN FINANCIERA", "code": "IN51415", "lvl": 501, "year": 5, "pre": ["IN41415"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 55, "name": "ECONOMETRÍA", "code": "IN51515", "lvl": 501, "year": 5, "pre": [], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 56, "name": "ELECTIVO I", "code": "IN51615", "lvl": 501, "year": 5, "pre": [], "sct": 4, "cat": "ELECTIVA" },
  { "id": 57, "name": "GESTIÓN DE OPERACIONES II", "code": "IN52115", "lvl": 502, "year": 5, "pre": ["IN51215"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 58, "name": "CONTABILIDAD DE COSTOS", "code": "IN52215", "lvl": 502, "year": 5, "pre": ["IN51315"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 59, "name": "GESTIÓN FINANCIERA", "code": "IN52315", "lvl": 502, "year": 5, "pre": ["IN51315", "IN51415"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 60, "name": "MARKETING INDUSTRIAL", "code": "IN52415", "lvl": 502, "year": 5, "pre": [], "sct": 7, "cat": "ESPECIALIDAD" },
  { "id": 61, "name": "ELECTIVO II", "code": "IN52515", "lvl": 502, "year": 5, "pre": [], "sct": 4, "cat": "ELECTIVA" },
  { "id": 62, "name": "ELECTIVO III", "code": "IN52615", "lvl": 502, "year": 5, "pre": [], "sct": 4, "cat": "ELECTIVA" },
  { "id": 63, "name": "GESTIÓN CUANTITATIVA DE ORGANIZACIONES INDUSTRIALES I", "code": "IN61515", "lvl": 601, "year": 6, "pre": [], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 64, "name": "GESTIÓN DE LA CADENA DE SUMINISTRO", "code": "IN61215", "lvl": 601, "year": 6,  "pre": ["IN52115"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 65, "name": "FORMULACIÓN Y EVALUACIÓN DE PROYECTO", "code": "IN61315", "lvl": 601, "year": 6,  "pre": ["IN52315"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 66, "name": "TRABAJO DE TITULACIÓN I", "code": "IN61115", "lvl": 601, "year": 6,  "pre": ["IN52115", "IN52215", "IN52315", "IN52415", "IN52515", "IN52615"], "sct": 7, "cat": "ESPECIALIDAD" },
  { "id": 67, "name": "GESTIÓN DE LA INNOVACIÓN Y EL EMPRENDIMIENTO", "code": "IN61415", "lvl": 601, "year": 6,  "pre": [], "sct": 7, "cat": "ESPECIALIDAD" },
  { "id": 68, "name": "GESTIÓN CUANTITATIVA DE ORGANIZACIONES INDUSTRIALES II", "code": "IN62515", "lvl": 602, "year": 6, "pre": ["IN61515"], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 69, "name": "GESTIÓN DE PROYECTOS", "code": "IN62215", "lvl": 602, "year": 6, "pre": ["IN61315"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 70, "name": "GESTIÓN Y CONTROL DE CALIDAD", "code": "IN62315", "lvl": 602, "year": 6, "pre": ["IN52115"], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 71, "name": "TRABAJO DE TITULACIÓN  II", "code": "IN62115", "lvl": 602, "year": 6, "pre": ["IN61115"], "sct": 11, "cat": "ESPECIALIDAD" },
  { "id": 72, "name": "GESTIÓN ESTRATÉGICA", "code": "IN62415", "lvl": 602, "year": 6, "pre": [], "sct": 6, "cat": "ESPECIALIDAD" }
];
let aprobadas = JSON.parse(localStorage.getItem('uda_progress')) || [];

function render() {
    const container = document.getElementById('malla-container');
    container.innerHTML = '';
    for (let y = 1; y <= 6; y++) {
        const anoCol = document.createElement('div');
        anoCol.className = 'ano-col';
        
        // Etiqueta de Año con función click
        const labelAno = document.createElement('div');
        labelAno.className = 'ano-label';
        labelAno.style.cursor = 'pointer';
        labelAno.innerText = `AÑO ${y}`;
        labelAno.onclick = () => toggleGrupo('year', y);
        anoCol.appendChild(labelAno);

        [y * 100 + 1, y * 100 + 2].forEach(l => {
            const nivelSec = document.createElement('div');
            nivelSec.className = 'nivel-section';
            
            // Etiqueta de Nivel con función click
            const labelNivel = document.createElement('div');
            labelNivel.className = 'nivel-label';
            labelNivel.style.cursor = 'pointer';
            labelNivel.innerText = `NIVEL ${l}`;
            labelNivel.onclick = () => toggleGrupo('lvl', l);
            
            nivelSec.appendChild(labelNivel);
            materias.filter(m => m.lvl === l).forEach(m => {
                nivelSec.appendChild(createCard(m));
            });
            anoCol.appendChild(nivelSec);
        });
        container.appendChild(anoCol);
    }
    updateStats();
}

function createCard(m) {
    const div = document.createElement('div');
    const isA = aprobadas.includes(m.code);
    const can = m.pre.every(p => aprobadas.includes(p));
    
    div.className = `materia ${m.cat} ${isA ? 'aprobada' : ''} ${can ? 'disponible' : ''}`;
    div.onclick = () => toggleMateria(m.code);
    
    div.innerHTML = `
        <div class="info-top">
            <span>#${m.id}</span>
            <span>${m.code}</span>
        </div>
        <div class="nombre">${m.name}</div>
        <div class="info-bottom">
            <span>Req: ${m.pre.length}</span>
            <span>SCT ${m.sct}</span>
        </div>`;
    return div;
}

function toggleMateria(code) {
    if (aprobadas.includes(code)) {
        aprobadas = aprobadas.filter(c => c !== code);
        let changed = true;
        while(changed) {
            changed = false;
            aprobadas.forEach(a => {
                let m = materias.find(x => x.code === a);
                if (m && !m.pre.every(p => aprobadas.includes(p))) {
                    aprobadas = aprobadas.filter(x => x !== a);
                    changed = true;
                }
            });
        }
    } else {
        aprobadas.push(code);
    }
    localStorage.setItem('uda_progress', JSON.stringify(aprobadas));
    render();
}

function updateStats() {
    const totalSCT = materias.reduce((acc, m) => acc + m.sct, 0);
    const currentSCT = materias.filter(m => aprobadas.includes(m.code)).reduce((acc, m) => acc + m.sct, 0);
    
    if(document.getElementById('ramos-count')) document.getElementById('ramos-count').innerText = aprobadas.length;
    if(document.getElementById('sct-total')) document.getElementById('sct-total').innerText = currentSCT;
    if(document.getElementById('porcentaje')) {
        document.getElementById('porcentaje').innerText = Math.round((currentSCT / (totalSCT || 1)) * 100) + '%';
    }

    const estimateDiv = document.getElementById('time-estimate');
    if (estimateDiv) {
        let ramosPendientes = materias.filter(m => !aprobadas.includes(m.code));
        
        if (ramosPendientes.length === 0) {
            estimateDiv.innerText = "¡Felicidades! Ya eres Ingeniero Civil Industrial.";
        } else {
            let copiaAprobadas = [...aprobadas];
            let contadorSemestres = 0;

            // 1. VARIABLE DE ESTADO: ¿En qué semestre cronológico estamos?
            // Si no hay nada aprobado, partimos en el semestre 0 para que el primer avance sea el 1.
            let semestreCronologico = 0; 
            
            if (aprobadas.length > 0) {
                // Buscamos el nivel más alto aprobado (102, 202, 302...)
                let niveles = materias.filter(m => aprobadas.includes(m.code)).map(m => m.lvl);
                let maxLvl = Math.max(...niveles);
                
                // Convertimos nivel a semestre (ej: 302 -> semestre 6)
                let añoBase = Math.floor(maxLvl / 100);
                let esSegundoSemestre = (maxLvl % 2 === 0);
                semestreCronologico = (añoBase - 1) * 2 + (esSegundoSemestre ? 2 : 1);
            }

            // 2. SIMULACIÓN
            while (ramosPendientes.length > 0 && contadorSemestres < 24) {
                contadorSemestres++;
                let actualSimulado = semestreCronologico + contadorSemestres;
                let esImparActual = (actualSimulado % 2 !== 0);
                
                // Nivel de año actual para la regla de adelanto
                let añoActual = Math.ceil(actualSimulado / 2);

                let ramosParaEsteSemestre = [];

                for (let m of ramosPendientes) {
                    let cumplePre = m.pre.every(p => copiaAprobadas.includes(p));
                    let nivelMateriaEsImpar = (m.lvl % 2 !== 0);
                    let seDicta = (nivelMateriaEsImpar === esImparActual);
                    
                    // REGLA: Solo adelantamos 1 año (max 2 semestres adelante del actual)
                    let dentroDeRango = m.year <= (añoActual + 1);

                    if (cumplePre && seDicta && dentroDeRango) {
                        ramosParaEsteSemestre.push(m.code);
                    }
                }

                copiaAprobadas.push(...ramosParaEsteSemestre);
                ramosPendientes = materias.filter(m => !copiaAprobadas.includes(m.code));
            }

            // 3. VARIABLE DE SALIDA: Mostrar años y semestres
            let totalAnos = Math.floor(contadorSemestres / 2);
            let totalSems = contadorSemestres % 2;
            
            let msg = "¡Estás a ";
            if (totalAnos > 0) msg += `${totalAnos} año${totalAnos > 1 ? 's' : ''}`;
            if (totalAnos > 0 && totalSems > 0) msg += " y ";
            if (totalSems > 0) msg += "1 semestre";
            
            estimateDiv.innerText = msg + " para ser Ingeniero Civil Industrial!";
        }
    }
}
function compartirAvance() {
    const pct = document.getElementById('porcentaje').innerText;
    const ramos = aprobadas.length;
    const text = `📊 Mi avance en Ingeniería Civil Industrial UDA: ${pct} (${ramos} de 72 ramos aprobados).`;
    if (navigator.share) {
        navigator.share({ title: 'Mi Malla UDA', text: text, url: window.location.href });
    } else {
        alert(text);
    }
}

function exportarPDF() { window.print(); }

function resetMalla() { 
    if(confirm("¿Seguro que quieres borrar todo tu avance?")) { 
        aprobadas = []; 
        localStorage.clear(); 
        render(); 
    } 
}

function toggleGrupo(tipo, valor) {
    const ramosGrupo = materias.filter(m => m[tipo] === valor);
    const codigosGrupo = ramosGrupo.map(m => m.code);
    const todosAprobados = codigosGrupo.every(code => aprobadas.includes(code));

    if (todosAprobados) {
        aprobadas = aprobadas.filter(code => !codigosGrupo.includes(code));
        let changed = true;
        while(changed) {
            changed = false;
            aprobadas.forEach(a => {
                let m = materias.find(x => x.code === a);
                if (m && !m.pre.every(p => aprobadas.includes(p))) {
                    aprobadas = aprobadas.filter(x => x !== a);
                    changed = true;
                }
            });
        }
    } else {
        // Marcado inteligente respetando requisitos
        ramosGrupo.forEach(m => {
            if (!aprobadas.includes(m.code) && m.pre.every(p => aprobadas.includes(p))) {
                aprobadas.push(m.code);
            }
        });
    }
    localStorage.setItem('uda_progress', JSON.stringify(aprobadas));
    render();
}

document.addEventListener('DOMContentLoaded', render);