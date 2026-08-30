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

// Claves para localStorage
const THEME_KEY = 'jessy_portfolio_theme';
const VISITOR_NAME_KEY = 'jessy_visitor_name';
const VISIT_COUNT_KEY = 'jessy_visit_count';

// Función 1: Inicializar tema desde localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggleButton.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        themeToggleButton.textContent = '🌙';
    }
}

// Función 2: Alternar modo oscuro y guardar preferencia
function toggleTheme() {
    const isDarkMode = document.body.classList.contains('dark-mode');
    
    if (isDarkMode) {
        document.body.classList.remove('dark-mode');
        themeToggleButton.textContent = '🌙';
        localStorage.setItem(THEME_KEY, 'light');
    } else {
        document.body.classList.add('dark-mode');
        themeToggleButton.textContent = '☀️';
        localStorage.setItem(THEME_KEY, 'dark');
    }
}

// Función 3: Mostrar mensaje de bienvenida personalizado con localStorage
function displayWelcomeMessage() {
    const savedName = localStorage.getItem(VISITOR_NAME_KEY);
    
    if (savedName) {
        welcomeMessage.textContent = `¡Hola de nuevo, ${savedName}! Gracias por volver a mi portafolio.`;
        welcomeMessage.classList.add('visible');
    }
}

// Función 4: Guardar nombre del visitante
function saveVisitorName(visitorName) {
    if (visitorName) {
        localStorage.setItem(VISITOR_NAME_KEY, visitorName);
    }
}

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

// Función 7: Mostrar fecha actual - funcionalidad adicional
function displayCurrentDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = now.toLocaleDateString('es-EC', options);
    currentDateElement.textContent = `Hoy es: ${formattedDate}`;
}

// Evento 1: click en toggle de tema
themeToggleButton.addEventListener('click', toggleTheme);

// Evento 2: submit del formulario con validación
contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const formData = {
        nombre: nameInput.value,
        correo: emailInput.value,
        mensaje: messageInput.value
    };

    const validationResult = validateContactForm(formData);

    if (validationResult.isValid) {
        // Guardar nombre en localStorage y mostrar confirmación - Manipulación del DOM 1 y 2
        saveVisitorName(formData.nombre);
        
        formStatus.textContent = `¡Gracias ${formData.nombre}! Tu mensaje ha sido recibido. Te contactaré pronto.`;
        formStatus.className = 'form__status form__status--success';
        
        // Actualizar mensaje de bienvenida dinámicamente
        welcomeMessage.textContent = `¡Gracias por escribir, ${formData.nombre}!`;
        welcomeMessage.classList.add('visible');

        // Limpiar formulario después de 2 segundos
        setTimeout(() => {
            contactForm.reset();
            formStatus.textContent = '';
        }, 3000);
    } else {
        formStatus.textContent = validationResult.errorMessage;
        formStatus.className = 'form__status form__status--error';
    }
});

// Evento 3: mouseover en tarjetas de proyecto - Manipulación del DOM
projectCards.forEach((card) => {
    card.addEventListener('mouseover', function() {
        card.classList.add('card--active');
    });

    card.addEventListener('mouseout', function() {
        card.classList.remove('card--active');
    });

    // Evento 4: click en tarjeta para mostrar info extra
    card.addEventListener('click', function() {
        const projectName = card.getAttribute('data-project');
        console.log(`Proyecto seleccionado: ${projectName}`);
        // Cambia sutilmente el estilo al hacer click
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
    });
});


// Evento 5: click para mostrar/ocultar información adicional
btnInfo.addEventListener('click', function() {
    extraInfo.classList.toggle('hidden');
    
    if (extraInfo.classList.contains('hidden')) {
        btnInfo.textContent = 'Más sobre mi enfoque';
    } else {
        btnInfo.textContent = 'Ocultar información';
    }
});

// Evento 6: input en tiempo real para quitar errores
[nameInput, emailInput, messageInput].forEach((inputField) => {
    inputField.addEventListener('input', function() {
        inputField.classList.remove('form__input--error');
        if (formStatus.classList.contains('form__status--error')) {
            formStatus.textContent = '';
        }
    });
});

// Evento 7: scroll para botón volver al inicio - funcionalidad adicional
window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
        backToTopButton.classList.remove('hidden');
    } else {
        backToTopButton.classList.add('hidden');
    }
});

// Evento 8: click en volver al inicio
backToTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    displayWelcomeMessage();
    updateVisitCounter();
    displayCurrentDate();
    console.log('Portafolio de Jessy Baque cargado correctamente');
});
