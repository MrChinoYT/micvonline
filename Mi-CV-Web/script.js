let estructuraActual = 'clasico';

// INICIAR AL CARGAR
window.onload = function() {
    verificarBloqueo();
    actualizarColores();
};

// 1. LÓGICA DE COBRO (LINK REAL: https://mpago.la/1iMDtPx)
function iniciarProcesoPago() {
    if (verificarBloqueo()) return;

    // Abrir Mercado Pago
    window.open('https://mpago.la/1iMDtPx', '_blank');

    // Cambiar botón para el segundo paso
    const boton = document.getElementById('btnPagar');
    boton.innerText = "✅ YA PAGUÉ, DESCARGAR CV";
    boton.style.background = "#2980b9";
    
    boton.onclick = function() {
        if (confirm("¿Confirmas que ya realizaste el pago de $10 MXN?")) {
            alert("¡Gracias por tu pago! Generando tu archivo...");
            
            // Quitar marca de agua y descargar
            document.getElementById('watermark').style.display = 'none';
            descargarPDF();
            
            // Bloqueo de seguridad
            localStorage.setItem('fechaUltimaDescarga', Date.now().toString());
            verificarBloqueo();

            // Restaurar visualmente tras 5 seg
            setTimeout(() => {
                document.getElementById('watermark').style.display = 'block';
                boton.innerText = "💳 PAGAR $10 Y DESCARGAR";
                boton.style.background = "#27ae60";
                boton.onclick = iniciarProcesoPago;
            }, 5000);
        }
    };
}

// 2. SEGURIDAD DE 10 DÍAS
function verificarBloqueo() {
    const ultima = localStorage.getItem('fechaUltimaDescarga');
    const boton = document.getElementById('btnPagar');
    const mensaje = document.getElementById('mensajeEspera');

    if (ultima) {
        const diasPasados = (new Date() - new Date(parseInt(ultima))) / (1000 * 3600 * 24);
        if (diasPasados < 10) {
            boton.disabled = true;
            boton.innerText = "⏳ ESPERA " + (10 - Math.floor(diasPasados)) + " DÍAS";
            boton.style.background = "#95a5a6";
            mensaje.style.display = "block";
            return true;
        }
    }
    return false;
}

// 3. POLÍTICA DE PRIVACIDAD
function mostrarPrivacidad() {
    alert("POLÍTICA DE PRIVACIDAD:\n\n1. Tus datos personales NO se guardan en ningún servidor.\n2. La información se borra permanentemente al cerrar o refrescar la pestaña.\n3. Usamos cookies locales solo para controlar el tiempo de descarga.\n4. No compartimos información con terceros.");
}

// 4. FUNCIONES DEL EDITOR
function cambiarEstructura(n) { 
    document.getElementById('documentoCV').className = 'hoja-cv ' + n; 
    estructuraActual = n; 
}

function actualizarColores() { 
    const p = document.getElementById('colorPrincipal').value;
    const s = document.getElementById('colorSecundario').value;
    document.documentElement.style.setProperty('--bg-principal', p);
    document.documentElement.style.setProperty('--color-acento', s);
}

function actualizarCV() {
    document.getElementById('cvNombre').innerText = document.getElementById('inputNombre').value || "TU NOMBRE";
    document.getElementById('cvTitulo').innerText = document.getElementById('inputTitulo').value || "TU PROFESIÓN";
    document.getElementById('cvTel').innerText = document.getElementById('inputTel').value || "Teléfono";
    document.getElementById('cvEmail').innerText = document.getElementById('inputEmail').value || "Email";
    document.getElementById('cvUbicacion').innerText = document.getElementById('inputUbicacion').value || "Ubicación";
    document.getElementById('cvPerfil').innerText = document.getElementById('inputPerfil').value || "Resumen profesional...";
    document.getElementById('cvExp').innerText = document.getElementById('inputExp').value || "Historial laboral...";
    document.getElementById('cvEdu').innerText = document.getElementById('inputEdu').value || "Estudios...";
    document.getElementById('cvSkills').innerText = document.getElementById('inputSkills').value || "Habilidades...";
}

function cargarFoto() {
    const input = document.getElementById('inputFoto');
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) { document.getElementById('cvFotoVista').src = e.target.result; }
        reader.readAsDataURL(input.files[0]);
    }
}

// 5. GENERAR EL PDF
function descargarPDF() {
    const elemento = document.getElementById('documentoCV');
    const opciones = {
        margin: 0,
        filename: 'Generador_de_CV.pdf',
        image: { type: 'jpeg', quality: 0.99 },
        html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opciones).from(elemento).save();
}