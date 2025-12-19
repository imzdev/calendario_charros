const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
const diasS = ["D", "L", "M", "X", "J", "V", "S"];

// --- AQUÍ PEGAS TUS DATOS PARA GITHUB ---
const datosFijos = [
    // --- CUMPLEAÑOS ---
    { id: 1, tipo: "cumple", nombre: "Agustin", foto: "agustin.webp", fecha: "2026-03-05", info: "¡Feliz Cumpleaños! al más gruñon" },
    { id: 2, tipo: "cumple", nombre: "Fran", foto: "fran.webp", fecha: "2026-03-23", info: "¡Feliz Cumpleaños! a la más toxica" },
    { id: 3, tipo: "cumple", nombre: "Gabriel", foto: "gabriel.webp", fecha: "2026-03-20", info: "¡Feliz Cumpleaños! a la maquina de chambear" },
    { id: 4, tipo: "cumple", nombre: "Pame", foto: "pame.webp", fecha: "2026-04-16", info: "¡Feliz Cumpleaños La mejor peladora de tom-ates!" },
    { id: 5, tipo: "cumple", nombre: "Sergio", foto: "abuelo.webp", fecha: "2026-05-21", info: "¡Feliz Cumpleaños Abuelo!" },
    { id: 6, tipo: "cumple", nombre: "Kari", foto: "kari.webp", fecha: "2026-06-05", info: "¡Feliz Cumpleaños lo más grande del mall!" },
    { id: 7, tipo: "cumple", nombre: "Gerardo", foto: "papi.webp", fecha: "2026-06-07", info: "¡Feliz Cumpleaños Papi!" },

    // --- VENTAS DE HOTDOGS (COMPLETADAS) ---
    // Nota: El tipo debe ser "completada" para el color morado
    { id: 100, tipo: "completada", nombre: "Gran inicio de la Temporada de Completos", fecha: "2026-01-10", info: "Venta de completos ¡No faltes!" },
    { id: 101, tipo: "completada", nombre: "Completada", fecha: "2026-01-10", info: "Recaudación para el paseo." },
    { id: 102, tipo: "completada", nombre: "Completada", fecha: "2026-01-31", info: "Recaudación para el paseo." },
     { id: 103, tipo: "completada", nombre: "Completada", fecha: "2026-02-07", info: "Recaudación para el paseo." },
     { id: 104, tipo: "completada", nombre: "Completada", fecha: "2026-02-28", info: "Recaudación para el paseo." },
     { id: 105, tipo: "completada", nombre: "Completada", fecha: "2026-03-07", info: "Recaudación para el paseo." },
     { id: 106, tipo: "completada", nombre: "Completada", fecha: "2026-03-21", info: "Recaudación para el paseo." },
     { id: 107, tipo: "completada", nombre: "Completada", fecha: "2026-04-18", info: "Recaudación para el paseo." },
     { id: 108, tipo: "completada", nombre: "Completada", fecha: "2026-04-25", info: "Recaudación para el paseo." },
     { id: 109, tipo: "completada", nombre: "Completada", fecha: "2026-05-09", info: "Recaudación para el paseo." },
     { id: 110, tipo: "completada", nombre: "Completada", fecha: "2026-05-30", info: "Recaudación para el paseo." },
     { id: 109, tipo: "completada", nombre: "Completada", fecha: "2026-06-06", info: "Recaudación para el paseo." },
     { id: 110, tipo: "completada", nombre: "Completada", fecha: "2026-06-27", info: "Ultima venta del primer semestre." },


    // --- PASEOS ---
    // Nota: El tipo debe ser "paseo" para el color verde
    { id: 200, tipo: "paseo", nombre: "Primer paseo a la playa", fecha: "2026-04-11", info: "Primer paseo los charros 2026." },
    { id: 201, tipo: "paseo", nombre: "Primer paseo a la playa", fecha: "2026-04-12", info: "Primer paseo los charros 2026." }
];

let actividadesNuevas = JSON.parse(localStorage.getItem('cal_2026_final_v2')) || [];
let actividades = [...datosFijos, ...actividadesNuevas];

function renderYear() {
    const yearGrid = document.getElementById('year-grid');
    if(!yearGrid) return;
    yearGrid.innerHTML = '';

    for (let m = 0; m < 12; m++) {
        const monthDiv = document.createElement('div');
        let html = `<div class="month-name">${meses[m]}</div><div class="calendar-grid">`;
        
        diasS.forEach(d => html += `<div style="opacity:0.3; text-align:center; font-size:0.6rem;">${d}</div>`);

        const firstDay = new Date(2026, m, 1).getDay();
        const daysInMonth = new Date(2026, m + 1, 0).getDate();

        for (let e = 0; e < firstDay; e++) html += `<div></div>`;

        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `2026-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const act = actividades.find(a => a.fecha === dateStr);
            
            if (act) {
                if (act.tipo === 'cumple') {
                    html += `<div class="day"><img src="icon_calendar/${act.foto}" class="day-photo" onclick="showModal('${act.id}')"></div>`;
                } else {
                    const clase = act.tipo === 'completada' ? 'dot-completada' : 'dot-paseo';
                    html += `<div class="day has-activity ${clase}" onclick="showModal('${act.id}')">${d}</div>`;
                }
            } else {
                html += `<div class="day">${d}</div>`;
            }
        }
        monthDiv.innerHTML = html + `</div>`;
        yearGrid.appendChild(monthDiv);
    }
}

// GESTIÓN DE VISTAS Y ADMIN
function openLoginModal() { document.getElementById('login-modal').classList.remove('hidden'); }
function closeLoginModal() { document.getElementById('login-modal').classList.add('hidden'); }

function validateAdmin() {
    if (document.getElementById('admin-pass-input').value === "root") {
        closeLoginModal();
        toggleView('admin');
    } else { alert("Clave incorrecta"); }
}

function toggleView(view) {
    document.getElementById('view-colaborador').classList.toggle('hidden', view === 'admin');
    document.getElementById('view-admin').classList.toggle('hidden', view === 'colaborador');
    if(view === 'admin') renderAdminList();
    renderYear();
}

function togglePhotoInput() {
    const isCumple = document.getElementById('event-type').value === 'cumple';
    document.getElementById('photo-input-group').classList.toggle('hidden', !isCumple);
}

document.getElementById('event-form').onsubmit = (e) => {
    e.preventDefault();
    const datos = {
        id: Date.now(),
        tipo: document.getElementById('event-type').value,
        nombre: document.getElementById('event-name').value,
        foto: document.getElementById('event-photo').value.trim(),
        fecha: document.getElementById('event-date').value,
        info: document.getElementById('event-info').value
    };
    actividadesNuevas.push(datos);
    actividades = [...datosFijos, ...actividadesNuevas];
    localStorage.setItem('cal_2026_final_v2', JSON.stringify(actividadesNuevas));
    e.target.reset();
    renderYear();
    renderAdminList();
};

function renderAdminList() {
    const container = document.getElementById('event-list-container');
    container.innerHTML = actividadesNuevas.map(a => `
        <div style="display:flex; justify-content:space-between; font-size:0.7rem; background:#000; padding:5px; margin-bottom:5px; border-radius:5px;">
            <span>${a.nombre}</span>
            <button onclick="deleteEvent(${a.id})" style="color:red; background:none; border:none; cursor:pointer;">X</button>
        </div>
    `).join('');
}

function deleteEvent(id) {
    actividadesNuevas = actividadesNuevas.filter(a => a.id !== id);
    actividades = [...datosFijos, ...actividadesNuevas];
    localStorage.setItem('cal_2026_final_v2', JSON.stringify(actividadesNuevas));
    renderAdminList();
    renderYear();
}

function showModal(id) {
    const act = actividades.find(a => a.id.toString() === id.toString());
    if(!act) return;
    const f = act.fecha.split('-').reverse().join('/');
    const media = act.tipo === 'cumple' ? 
        `<img src="icon_calendar/${act.foto}" style="width:80px; height:80px; border-radius:50%; object-fit:cover; border:2px solid var(--accent);">` : 
        `<div style="font-size:3rem;">${act.tipo === 'completada' ? '🌭' : '🏝️'}</div>`;
    
    document.getElementById('modal-body').innerHTML = `
        ${media} <h2 style="margin:10px 0 0 0;">${act.nombre}</h2>
        <p style="color:var(--primary); font-weight:800; margin:5px 0;">${f}</p>
        <p style="font-size:0.8rem; opacity:0.8;">${act.info || ''}</p>`;
    document.getElementById('event-modal').classList.remove('hidden');
}

function closeModal() { document.getElementById('event-modal').classList.add('hidden'); }

renderYear();