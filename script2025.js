const malla2025Data = [
 { "id": 1, "name": "MATEMÁTICA", "code": "", "lvl": 101, "year": 1, "pre": [], "sct": 6, "cat": "GENERAL" },
  { "id": 2, "name": "INTRODUCCIÓN A LA FÍSICA", "code": "", "lvl": 101, "year": 1, "pre": [], "sct": 6, "cat": "GENERAL" },
  { "id": 3, "name": "QUÍMICA", "code": "", "lvl": 101, "year": 1, "pre": [], "sct": 6, "cat": "ESPECIALIDAD" },
  { "id": 4, "name": "TALLER DE FORMACIÓN UNIVERSITARIA", "code": "", "lvl": 101, "year": 1, "pre": [], "sct": 2, "cat": "PRÁCTICA" },
  { "id": 5, "name": "TALLER DE INTRODUCCIÓN A LA INGENIERÍA INDUSTRIAL", "code": "", "lvl": 101, "year": 1, "pre": [], "sct": 5, "cat": "PRÁCTICA" },
  { "id": 6, "name": "TALLER DE FORMACIÓN CIUDADANA", "code": "", "lvl": 101, "year": 1, "pre": [], "sct": 2, "cat": "PRÁCTICA" },
  { "id": 7, "name": "OPTATIVO I", "code": "", "lvl": 102, "year": 1, "pre": [], "sct": 3, "cat": "OPTATIVA" }, 
  { "id": 8, "name": "CÁLCULO I", "code": "", "lvl": 102, "year": 1, "pre": [1], "sct": 5, "cat": "GENERAL" },
  { "id": 9, "name": "ÁLGEBRA I", "code": "", "lvl": 102, "year": 1, "pre": [], "sct": 5, "cat": "GENERAL" },
  { "id": 10, "name": "FÍSICA I", "code": "", "lvl": 102, "year": 1, "pre": [2], "sct": 6, "cat": "GENERAL" },
  { "id": 11, "name": "INTRODUCCIÓN A LA PROGRAMACIÓN", "code": "", "lvl": 102, "year": 1, "pre": [], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 12, "name": "TALLER DE DESARROLLO SOSTENIBLE", "code": "", "lvl": 102, "year": 1, "pre": [5], "sct": 3, "cat": "PRÁCTICA" },
  { "id": 13, "name": "TALLER DE COMUNICACIÓN", "code": "", "lvl": 102, "year": 1, "pre": [], "sct": 4, "cat": "PRÁCTICA" },
  { "id": 14, "name": "OPTATIVO II", "code": "", "lvl": 102, "year": 1, "pre": [], "sct": 3, "cat": "OPTATIVA" },
  { "id": 15, "name": "CÁLCULO II", "code": "", "lvl": 201, "year": 2, "pre": [8,9], "sct": 5, "cat": "GENERAL" },
  { "id": 16, "name": "ÁLGEBRA II", "code": "", "lvl": 201, "year": 2, "pre": [9], "sct": 5, "cat": "GENERAL" },
  { "id": 17, "name": "FÍSICA II", "code": "", "lvl": 201, "year": 2, "pre": [10,8], "sct": 6, "cat": "GENERAL" },
  { "id": 18, "name": "DISEÑO DE INGENIERÍA", "code": "", "lvl": 201, "year": 2, "pre": [9], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 19, "name": "TÓPICOS DE ECONOMÍA", "code": "", "lvl": 201, "year": 2, "pre": [1], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 20, "name": "TALLER DE PROGRAMACIÓN", "code": "", "lvl": 201, "year": 2, "pre": [11], "sct": 3, "cat": "PRÁCTICA" },
  { "id": 21, "name": "OPTATIVO III", "code": "", "lvl": 201, "year": 2, "pre": [], "sct": 3, "cat": "OPTATIVA" },
  { "id": 22, "name": "CÁLCULO III", "code": "", "lvl": 202, "year": 2, "pre": [15,16], "sct": 5, "cat": "GENERAL" },
  { "id": 23, "name": "TERMODINÁMICA", "code": "", "lvl": 202, "year": 2, "pre": [3,8], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 24, "name": "FÍSICA III", "code": "", "lvl": 202, "year": 2, "pre": [17], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 25, "name": "TALLER DE DISEÑO DE PRODUCTO", "code": "", "lvl": 202, "year": 2, "pre": [18], "sct": 2, "cat": "PRÁCTICA" },
  { "id": 26, "name": "MICROECONOMÍA", "code": "", "lvl": 202, "year": 2, "pre": [19], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 27, "name": "RESISTENCIA DE MATERIALES", "code": "", "lvl": 202, "year": 2, "pre": [10], "sct": 6, "cat": "ESPECIALIDAD" },
  { "id": 28, "name": "INGLÉS I", "code": "", "lvl": 202, "year": 2, "pre": [], "sct": 3, "cat": "GENERAL" },
  { "id": 29, "name": "ECUACIONES DIFERENCIALES", "code": "", "lvl": 301, "year": 3, "pre": [15,16], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 30, "name": "ESTADÍSTICA APLICADA", "code": "", "lvl": 301, "year": 3, "pre": [22], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 31, "name": "GESTIÓN AMBIENTAL", "code": "", "lvl": 301, "year": 3, "pre": [], "sct": 3, "cat": "ESPECIALIDAD" },
  { "id": 32, "name": "ADMINISTRACIÓN DE EMPRESAS", "code": "", "lvl": 301, "year": 3, "pre": [19], "sct": 4, "cat": "PRÁCTICA" },
  { "id": 33, "name": "MACROECONOMÍA", "code": "", "lvl": 301, "year": 3, "pre": [26], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 34, "name": "MECÁNICA DE FLUIDOS", "code": "", "lvl": 302, "year": 3, "pre": [8,23], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 35, "name": "TALLER DE HABILIDADES INTERPERSONALES", "code": "", "lvl": 301, "year": 3, "pre": [22,23,24,25,26,27,28], "sct": 4, "cat": "PRÁCTICA" },
  { "id": 36, "name": "INGENIERÍA DE CONTROL", "code": "", "lvl": 302, "year": 3, "pre": [24,29], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 37, "name": "ESTADÍSTICA APLICADA II", "code": "", "lvl": 302, "year": 3, "pre": [30], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 38, "name": "MÉTODOS NUMÉRICOS", "code": "", "lvl": 302, "year": 3, "pre": [29], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 39, "name": "GESTIÓN DE LA SEGURIDAD INDUSTRIAL", "code": "", "lvl": 302, "year": 3, "pre": [32], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 40, "name": "GESTIÓN DE RECURSOS HUMANOS", "code": "", "lvl": 302, "year": 3, "pre": [], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 41, "name": "PROCESOS INDUSTRIALES", "code": "", "lvl": 302, "year": 3, "pre": [23,34], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 42, "name": "INGLÉS II", "code": "", "lvl": 302, "year": 3, "pre": [28], "sct": 3, "cat": "GENERAL" },
  { "id": 43, "name": "GESTIÓN DE OPERACIONES I", "code": "", "lvl": 401, "year": 4, "pre": [37], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 44, "name": "INVESTIGACIÓN OPERATIVA", "code": "", "lvl": 401, "year": 4, "pre": [30], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 45, "name": "CONTABILIDAD FINANCIERA", "code": "", "lvl": 401, "year": 4, "pre": [32], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 46, "name": "INGENIERÍA ECONÓMICA", "code": "", "lvl": 401, "year": 4, "pre": [], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 47, "name": "COMPORTAMIENTO ORGANIZACIONAL", "code": "", "lvl": 401, "year": 4, "pre": [40], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 48, "name": "MÉTODOS MULTIVARIADOS", "code": "", "lvl": 401, "year": 4, "pre": [37], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 49, "name": "TALLER DE ÉTICA EMPRESARIAL", "code": "", "lvl": 401, "year": 4, "pre": [32], "sct": 3, "cat": "PRÁCTICA" },
  { "id": 50, "name": "GESTIÓN DE OPERACIONES II", "code": "", "lvl": 402, "year": 4, "pre": [43], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 51, "name": "INVESTIGACIÓN OPERATIVA II", "code": "", "lvl": 402, "year": 4, "pre": [44], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 52, "name": "CONTABILIDAD DE COSTO", "code": "", "lvl": 402, "year": 4, "pre": [45], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 53, "name": "FINANZAS", "code": "", "lvl": 402, "year": 4, "pre": [45,46], "sct": 5, "cat": "ESPECIALIDAD" },
  { "id": 54, "name": "TALLER DE GESTIÓN DEL CAMBIO", "code": "", "lvl": 402, "year": 4, "pre": [47], "sct": 4, "cat": "PRÁCTICA" },
  { "id": 55, "name": "GESTIÓN DE ACTIVOS", "code": "", "lvl": 402, "year": 4, "pre": [37], "sct": 3, "cat": "ESPECIALIDAD" },
  { "id": 56, "name": "INGLÉS III", "code": "", "lvl": 402, "year": 4, "pre": [42], "sct": 3, "cat": "GENERAL" },
  { "id": 57, "name": "CADENA DE SUMINISTRO", "code": "", "lvl": 501, "year": 5, "pre": [50], "sct": 3, "cat": "ESPECIALIDAD" },
  { "id": 58, "name": "MARKETING", "code": "", "lvl": 501, "year": 5, "pre": [53], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 59, "name": "FORMULACIÓN DE PROYECTO", "code": "", "lvl": 501, "year": 5, "pre": [53,52], "sct": 3, "cat": "ESPECIALIDAD" },
  { "id": 60, "name": "TALLER DE INNOVACIÓN Y EMPRENDIMIENTO", "code": "", "lvl": 501, "year": 5, "pre": [52], "sct": 4, "cat": "PRÁCTICA" },
  { "id": 61, "name": "ELECTIVO I", "code": "", "lvl": 501, "year": 5, "pre": [], "sct": 2, "cat": "PRÁCTICA" },
  { "id": 62, "name": "TRABAJO DE TÍTULO I", "code": "", "lvl": 501, "year": 5, "pre": [50,51,52,53,54,55,56], "sct": 10, "cat": "PRÁCTICA" },
  { "id": 63, "name": "TALLER DE MODELAMIENTO Y SIMULACIÓN", "code": "", "lvl": 501, "year": 5, "pre": [50,51,52,53,54,55,56], "sct": 4, "cat": "PRÁCTICA" },
  { "id": 64, "name": "GESTIÓN DE LA CALIDAD", "code": "", "lvl": 502, "year": 5,  "pre": [57], "sct": 3, "cat": "ESPECIALIDAD" },
  { "id": 65, "name": "GESTIÓN ESTRATÉGICA", "code": "", "lvl": 502, "year": 5,  "pre": [58,59], "sct": 4, "cat": "ESPECIALIDAD" },
  { "id": 66, "name": "TALLER DE PROYECTOS", "code": "", "lvl": 502, "year": 5,  "pre": [59], "sct": 4, "cat": "PRÁCTICA" },
  { "id": 67, "name": "ELECTIVO II", "code": "", "lvl": 502, "year": 5,  "pre": [], "sct": 2, "cat": "PRÁCTICA" },
  { "id": 68, "name": "ELECTIVO III", "code": "", "lvl": 502, "year": 5, "pre": [], "sct": 2, "cat": "PRÁCTICA" },
  { "id": 69, "name": "TRABAJO DE TÍTULO II", "code": "", "lvl": 502, "year": 5, "pre": [62], "sct": 12, "cat": "PRÁCTICA" },
  { "id": 70, "name": "INGLÉS IV", "code": "", "lvl": 502, "year": 5, "pre": [56], "sct": 3, "cat": "GENERAL" }
];

// ASIGNACIÓN NECESARIA: Para que tus funciones no fallen buscando "materias"
const materias = malla2025Data; 

let aprobadas = JSON.parse(localStorage.getItem('uda_progress_2025')) || [];

function render() {
    const container = document.getElementById('malla-container');
    container.innerHTML = '';
    for (let y = 1; y <= 5; y++) { // Cambiado a 5 años que es lo que tiene tu data
        const anoCol = document.createElement('div');
        anoCol.className = 'ano-col';
        
        const labelAno = document.createElement('div');
        labelAno.className = 'ano-label';
        labelAno.style.cursor = 'pointer';
        labelAno.innerText = `AÑO ${y}`;
        labelAno.onclick = () => toggleGrupo('year', y);
        anoCol.appendChild(labelAno);

        [y * 100 + 1, y * 100 + 2].forEach(l => {
            const nivelSec = document.createElement('div');
            nivelSec.className = 'nivel-section';
            
            const labelNivel = document.createElement('div');
            labelNivel.className = 'nivel-label';
            labelNivel.style.cursor = 'pointer';
            labelNivel.innerText = `NIVEL ${l}`;
            labelNivel.onclick = () => toggleGrupo('lvl', l);
            
            nivelSec.appendChild(labelNivel);
            // Usando la variable materias (malla2025Data)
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
    // IMPORTANTE: Usamos m.id porque m.code está vacío en tu lista
    const isA = aprobadas.includes(m.id);
    const can = m.pre.every(p => aprobadas.includes(p));
    
    div.className = `materia ${m.cat} ${isA ? 'aprobada' : ''} ${can ? 'disponible' : ''}`;
    div.onclick = () => toggleMateria(m.id); // Cambiado a m.id
    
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

function toggleMateria(id) { // Ahora recibe id
    if (aprobadas.includes(id)) {
        aprobadas = aprobadas.filter(c => c !== id);
        let changed = true;
        while(changed) {
            changed = false;
            aprobadas.forEach(a => {
                let m = materias.find(x => x.id === a);
                if (m && !m.pre.every(p => aprobadas.includes(p))) {
                    aprobadas = aprobadas.filter(x => x !== a);
                    changed = true;
                }
            });
        }
    } else {
        aprobadas.push(id);
    }
    localStorage.setItem('uda_progress_2025', JSON.stringify(aprobadas));
    render();
}

function updateStats() {
    const totalSCT = materias.reduce((acc, m) => acc + m.sct, 0);
    const currentSCT = materias.filter(m => aprobadas.includes(m.id)).reduce((acc, m) => acc + m.sct, 0);
    
    if(document.getElementById('ramos-count')) document.getElementById('ramos-count').innerText = aprobadas.length;
    if(document.getElementById('sct-total')) document.getElementById('sct-total').innerText = currentSCT;
    if(document.getElementById('porcentaje')) {
        document.getElementById('porcentaje').innerText = Math.round((currentSCT / (totalSCT || 1)) * 100) + '%';
    }

    const estimateDiv = document.getElementById('time-estimate');
    if (estimateDiv) {
        let ramosPendientes = materias.filter(m => !aprobadas.includes(m.id));
        
        if (ramosPendientes.length === 0) {
            estimateDiv.innerText = "¡Felicidades! Ya eres Ingeniero Civil Industrial.";
        } else {
            let copiaAprobadas = [...aprobadas];
            let contadorSemestres = 0;
            let semestreCronologico = 0; 
            
            if (aprobadas.length > 0) {
                let niveles = materias.filter(m => aprobadas.includes(m.id)).map(m => m.lvl);
                let maxLvl = Math.max(...niveles);
                let añoBase = Math.floor(maxLvl / 100);
                let esSegundoSemestre = (maxLvl % 2 === 0);
                semestreCronologico = (añoBase - 1) * 2 + (esSegundoSemestre ? 2 : 1);
            }

            while (ramosPendientes.length > 0 && contadorSemestres < 24) {
                contadorSemestres++;
                let actualSimulado = semestreCronologico + contadorSemestres;
                let esImparActual = (actualSimulado % 2 !== 0);
                let añoActual = Math.ceil(actualSimulado / 2);
                let ramosParaEsteSemestre = [];

                for (let m of ramosPendientes) {
                    let cumplePre = m.pre.every(p => copiaAprobadas.includes(p));
                    let nivelMateriaEsImpar = (m.lvl % 2 !== 0);
                    let seDicta = (nivelMateriaEsImpar === esImparActual);
                    let dentroDeRango = m.year <= (añoActual + 1);

                    if (cumplePre && seDicta && dentroDeRango) {
                        ramosParaEsteSemestre.push(m.id);
                    }
                }
                copiaAprobadas.push(...ramosParaEsteSemestre);
                ramosPendientes = materias.filter(m => !copiaAprobadas.includes(m.id));
            }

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
    const text = `📊 Mi avance en Ingeniería Civil Industrial UDA: ${pct} (${ramos} de 70 ramos aprobados).`;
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
        localStorage.removeItem('uda_progress_2025'); 
        render(); 
    } 
}

function toggleGrupo(tipo, valor) {
    const ramosGrupo = materias.filter(m => m[tipo] === valor);
    const idsGrupo = ramosGrupo.map(m => m.id);
    const todosAprobados = idsGrupo.every(id => aprobadas.includes(id));

    if (todosAprobados) {
        aprobadas = aprobadas.filter(id => !idsGrupo.includes(id));
        let changed = true;
        while(changed) {
            changed = false;
            aprobadas.forEach(a => {
                let m = materias.find(x => x.id === a);
                if (m && !m.pre.every(p => aprobadas.includes(p))) {
                    aprobadas = aprobadas.filter(x => x !== a);
                    changed = true;
                }
            });
        }
    } else {
        ramosGrupo.forEach(m => {
            if (!aprobadas.includes(m.id) && m.pre.every(p => aprobadas.includes(p))) {
                aprobadas.push(m.id);
            }
        });
    }
    localStorage.setItem('uda_progress_2025', JSON.stringify(aprobadas));
    render();
}

// INICIO: Llamada a la función correcta
document.addEventListener('DOMContentLoaded', () => {
    render(); 
});