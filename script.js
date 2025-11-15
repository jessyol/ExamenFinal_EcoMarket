document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const loginForm = document.getElementById('login-form');
    const buzonForm = document.getElementById('buzon-form');
    const buzonFotoInput = document.getElementById('buzon-foto');
    const photoPreview = document.getElementById('photo-preview');
    const photoPlaceholder = document.getElementById('photo-placeholder');

    // --- 1. Lógica de Navegación y Vistas ---
    const showSection = (targetId) => {
        sections.forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(targetId).classList.add('active');

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') + '-section' === targetId) {
                link.classList.add('active');
            }
        });
    };

    // Listener para los enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const sectionName = e.target.getAttribute('data-section');
            showSection(sectionName + '-section');
        });
    });

    // --- 2. Funciones de Utilidad de Validación ---

    // Muestra o oculta un mensaje de error
    const displayError = (elementId, message, isValid) => {
        const errorElement = document.getElementById('error-' + elementId);
        const inputElement = document.getElementById(elementId);

        if (isValid) {
            errorElement.style.display = 'none';
            inputElement.style.border = '1px solid #bdc3c7';
        } else {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            inputElement.style.border = '2px solid var(--color-error)';
        }
    };

    // Muestra una caja de mensaje personalizada (no alert)
    const displayMessage = (boxId, type, message) => {
        const box = document.getElementById(boxId);
        box.className = 'message-box ' + type;
        box.textContent = message;
        box.style.display = 'block';
        setTimeout(() => {
            box.style.display = 'none';
        }, 5000); // Ocultar después de 5 segundos
    };

    // Valida que la entrada no contenga números (solo letras, espacios, acentos)
    const validateNoNumbers = (value) => {
        // Permite letras (incluyendo ñ, acentos), espacios y guiones
        return /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s'-]+$/.test(value.trim());
    };
    
    // Valida que la entrada contenga al menos una palabra
    const validateRequiredText = (value) => {
        return value.trim().length > 0;
    };

    // --- 3. Lógica del Formulario de Login ---
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('login-email');
        const passwordInput = document.getElementById('login-password');
        let isValid = true;

        // Validación simple de Email
        if (!emailInput.value.includes('@') || emailInput.value.length < 5) {
            displayError('login-email', 'Ingrese un correo electrónico válido.', false);
            isValid = false;
        } else {
            displayError('login-email', '', true);
        }

        // Validación de Contraseña
        if (passwordInput.value.length < 6) {
            displayError('login-password', 'La contraseña debe tener al menos 6 caracteres.', false);
            isValid = false;
        } else {
            displayError('login-password', '', true);
        }

        if (isValid) {
            console.log('Login exitoso. Datos:', {
                email: emailInput.value,
                password: passwordInput.value
            });
            displayMessage('login-message', 'success', 'Inicio de sesión exitoso. ¡Bienvenido!');
            loginForm.reset();
        } else {
            displayMessage('login-message', 'error', 'Error en el formulario. Revise los campos.');
        }
    });

    // --- 4. Lógica del Buzón de Empleo (Validaciones Específicas) ---
    
    // Previsualización de la fotografía
    buzonFotoInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                photoPreview.src = e.target.result;
                photoPreview.style.display = 'block';
                photoPlaceholder.style.display = 'none';
            };
            reader.readAsDataURL(file);
        } else {
            photoPreview.src = '#';
            photoPreview.style.display = 'none';
            photoPlaceholder.style.display = 'block';
        }
    });

    // Manejo y Validación del Formulario de Empleo
    buzonForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        const nombreInput = document.getElementById('buzon-nombre');
        const edadInput = document.getElementById('buzon-edad');
        const direccionInput = document.getElementById('buzon-direccion');
        const estudiosTextarea = document.getElementById('buzon-estudios');
        const trabajosTextarea = document.getElementById('buzon-trabajos');
        const areaInteresSelect = document.getElementById('buzon-area-interes');

        // Validación 1: Nombre (Texto y No vacío)
        if (!validateRequiredText(nombreInput.value) || !validateNoNumbers(nombreInput.value)) {
            displayError('buzon-nombre', 'Debe ingresar al menos un nombre y solo puede contener letras.', false);
            isFormValid = false;
        } else {
            displayError('buzon-nombre', '', true);
        }

        // Validación 2: Edad (Rango)
        const edad = parseInt(edadInput.value, 10);
        if (isNaN(edad) || edad < 18 || edad > 99) {
            displayError('buzon-edad', 'La edad debe estar entre 18 y 99 años.', false);
            isFormValid = false;
        } else {
            displayError('buzon-edad', '', true);
        }
        
        // Validación 3: Dirección (No vacío)
        if (!validateRequiredText(direccionInput.value)) {
            displayError('buzon-direccion', 'La dirección es obligatoria.', false);
            isFormValid = false;
        } else {
            displayError('buzon-direccion', '', true);
        }

        // Validación 4: Estudios (No vacío)
        if (!validateRequiredText(estudiosTextarea.value)) {
            displayError('buzon-estudios', 'Los estudios realizados son obligatorios.', false);
            isFormValid = false;
        } else {
            displayError('buzon-estudios', '', true);
        }

        // Validación 5: Trabajos (No vacío)
        if (!validateRequiredText(trabajosTextarea.value)) {
            displayError('buzon-trabajos', 'El historial de trabajo es obligatorio.', false);
            isFormValid = false;
        } else {
            displayError('buzon-trabajos', '', true);
        }

        // Validación 6: Área de Interés (Seleccionado)
        if (areaInteresSelect.value === "") {
            displayError('buzon-area-interes', 'Debe seleccionar un área de interés.', false);
            isFormValid = false;
        } else {
            displayError('buzon-area-interes', '', true);
        }
        
        // Si todas las validaciones pasan, se simula el envío
        if (isFormValid) {
            const formData = new FormData(buzonForm);
            const data = {};
            for (const [key, value] of formData.entries()) {
                data[key] = value;
            }

            console.log('Solicitud de Empleo enviada:', data);
            displayMessage('buzon-message', 'success', '¡Su solicitud ha sido enviada con éxito! Nos pondremos en contacto pronto.');
            buzonForm.reset();
            photoPreview.style.display = 'none';
            photoPlaceholder.style.display = 'block';
            // Devolvemos a la vista principal si es exitoso
            setTimeout(() => showSection('home-section'), 2000); 
        } else {
            // Si falla, se hace scroll al primer error
            const firstError = document.querySelector('.error-message[style*="block"]');
            if (firstError) {
                 firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            displayMessage('buzon-message', 'error', 'Por favor, corrija los errores marcados en el formulario.');
        }
    });

    // Inicializar mostrando la sección de inicio
    showSection('home-section');
});