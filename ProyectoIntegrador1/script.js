//variables principales
const themeToggleButton = document.getElementById('theme-toggle');
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('nombre');
const emailInput = document.getElementById('correo');
const messageInput = document.getElementById('mensaje');
const formStatus = document.getElementById('form-status');
const welcomeMessage = document.getElementById('welcome-message');
const visitCounterElement = document.getElementById('visit-counter');
const backToTopButton = document.getElementById('back-to-top');
const currentDateElement = document.getElementById('current-date');
const btnInfo = document.getElementById('btn-info');
const extraInfo = document.getElementById('extra-info');
const projectCards = document.querySelectorAll('.card');
const profileImage = document.getElementById('profile-image');



function toggleTheme() {
    const isDarkMode = document.body.classList.contains('dark-mode');
    
    if (isDarkMode) {
        document.body.classList.remove('dark-mode');
        themeToggleButton.textContent = '🌙';
        
    } else {
        document.body.classList.add('dark-mode');
        themeToggleButton.textContent = '☀️';
        
    }
}


themeToggleButton.addEventListener('click', toggleTheme);


// Función 5: Contador de visitas simulado con localStorage
function updateVisitCounter() {
    let visitCount = localStorage.getItem(VISIT_COUNT_KEY);
    
    if (visitCount) {
        visitCount = parseInt(visitCount) + 1;
    } else {
        visitCount = 1;
    }
    
    localStorage.setItem(VISIT_COUNT_KEY, visitCount);
    visitCounterElement.textContent = visitCount;
}


// Función 6: Validación básica del formulario
function validateContactForm(formData) {
    const { nombre, correo, mensaje } = formData;
    let isValid = true;
    let errorMessage = '';

    // Limpiar errores previos
    nameInput.classList.remove('form__input--error');
    emailInput.classList.remove('form__input--error');
    messageInput.classList.remove('form__input--error');

    // Estructura condicional: verifica vacíos
    if (!nombre.trim()) {
        isValid = false;
        errorMessage = 'Por favor, ingresa tu nombre.';
        nameInput.classList.add('form__input--error');
    } else if (!correo.trim()) {
        isValid = false;
        errorMessage = 'Por favor, ingresa tu correo electrónico.';
        emailInput.classList.add('form__input--error');
    } else if (!mensaje.trim()) {
        isValid = false;
        errorMessage = 'Por favor, escribe un mensaje.';
        messageInput.classList.add('form__input--error');
    } else if (!correo.includes('@') || !correo.includes('.')) {
        isValid = false;
        errorMessage = 'Por favor, ingresa un correo válido.';
        emailInput.classList.add('form__input--error');
    }

    return { isValid, errorMessage };
}
