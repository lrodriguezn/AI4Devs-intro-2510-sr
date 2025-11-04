// ==========================================
// REVERSE STRING APP - Script principal
// ==========================================

// Obtener elementos del DOM
const inputText = document.getElementById('inputText');
const reverseBtn = document.getElementById('reverseBtn');
const clearBtn = document.getElementById('clearBtn');
const resultSection = document.getElementById('resultSection');
const reversedText = document.getElementById('reversedText');
const copyBtn = document.getElementById('copyBtn');
const charCount = document.getElementById('charCount');

// ==========================================
// FUNCIÓN PRINCIPAL: Invertir texto
// ==========================================
/**
 * Invierte el contenido del textarea
 * - Divide el string en caracteres individuales
 * - Invierte el orden del array
 * - Une los caracteres nuevamente
 * Esto funciona correctamente con tildes y caracteres especiales
 */
function invertirTexto() {
    // Validar que haya texto en la entrada
    if (inputText.value.trim() === '') {
        alert('Por favor, ingresa algún texto para invertir');
        return;
    }

    // Invertir el texto: split('') -> reverse() -> join('')
    const invertido = inputText.value.split('').reverse().join('');

    // Mostrar el resultado
    reversedText.textContent = invertido;
    resultSection.classList.add('active');

    // Resetear el estado del botón de copiar
    copyBtn.textContent = '📋 Copiar resultado';
    copyBtn.classList.remove('copied');
}

// ==========================================
// FUNCIÓN: Limpiar campos
// ==========================================
/**
 * Limpia el campo de entrada y oculta el resultado
 */
function limpiar() {
    inputText.value = '';
    reversedText.textContent = '';
    resultSection.classList.remove('active');
    charCount.textContent = '0';
    copyBtn.textContent = '📋 Copiar resultado';
    copyBtn.classList.remove('copied');
    inputText.focus(); // Devolver el foco al campo de entrada
}

// ==========================================
// FUNCIÓN: Copiar al portapapeles
// ==========================================
/**
 * Copia el texto invertido al portapapeles
 * Usa la API Clipboard de JavaScript
 */
function copiarAlPortapapeles() {
    // Validar que haya texto para copiar
    if (reversedText.textContent.trim() === '') {
        return;
    }

    // Usar la API Clipboard para copiar
    navigator.clipboard.writeText(reversedText.textContent)
        .then(() => {
            // Cambiar el texto del botón temporalmente
            copyBtn.textContent = '✓ ¡Copiado!';
            copyBtn.classList.add('copied');

            // Resetear el botón después de 2 segundos
            setTimeout(() => {
                copyBtn.textContent = '📋 Copiar resultado';
                copyBtn.classList.remove('copied');
            }, 2000);
        })
        .catch(() => {
            alert('Error al copiar. Intenta de nuevo.');
        });
}

// ==========================================
// FUNCIÓN: Actualizar contador de caracteres
// ==========================================
/**
 * Actualiza el contador de caracteres en tiempo real
 */
function actualizarContador() {
    charCount.textContent = inputText.value.length;
}

// ==========================================
// EVENT LISTENERS - Asignar eventos a botones
// ==========================================

// Botón Invertir
reverseBtn.addEventListener('click', invertirTexto);

// Botón Limpiar
clearBtn.addEventListener('click', limpiar);

// Botón Copiar
copyBtn.addEventListener('click', copiarAlPortapapeles);

// Actualizar contador mientras se escribe
inputText.addEventListener('input', actualizarContador);

// Permitir invertir al presionar Enter
inputText.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        // Ctrl + Enter para invertir
        invertirTexto();
    }
});

// Inicializar contador al cargar la página
actualizarContador();