const fieldLabels = {
    name: 'nombre',
    email: 'correo electrónico',
    password: 'contraseña',
    password_confirmation: 'confirmación de contraseña',
    titulo: 'título',
    autor: 'autor',
    genero: 'género',
    anio_publicacion: 'año de publicación',
};

export function translateValidationMessage(message, field = '') {
    if (!message) return 'Ocurrió un error. Inténtalo de nuevo.';

    const attribute = fieldLabels[field] || fieldLabels[field.replace(/^.*\./, '')] || 'este campo';
    const normalized = message.trim();

    if (/^the given data was invalid\.?$/i.test(normalized)) {
        return 'Revisa los campos e inténtalo de nuevo.';
    }

    if (/must be a valid email address\.?$/i.test(normalized)) {
        return 'Escribe un correo electrónico válido.';
    }

    if (/has already been taken\.?$/i.test(normalized)) {
        return field === 'email' ? 'Este correo electrónico ya está registrado.' : `El ${attribute} ya está en uso.`;
    }

    if (/confirmation does not match\.?$/i.test(normalized)) {
        return 'La confirmación de la contraseña no coincide.';
    }

    if (/field is required\.?$/i.test(normalized)) {
        return `El campo ${attribute} es obligatorio.`;
    }

    const minimumCharacters = normalized.match(/must be at least (\d+) characters?\.?$/i);
    if (minimumCharacters) {
        if (field === 'password') {
            return `La contraseña debe tener al menos ${minimumCharacters[1]} caracteres.`;
        }

        return `El campo ${attribute} debe tener al menos ${minimumCharacters[1]} caracteres.`;
    }

    if (/must be an integer\.?$/i.test(normalized)) {
        return `El campo ${attribute} debe ser un número entero.`;
    }

    if (/must be a string\.?$/i.test(normalized)) {
        return `El campo ${attribute} debe ser texto.`;
    }

    if (/must not be greater than (\d+)\.?$/i.test(normalized)) {
        const maximum = normalized.match(/must not be greater than (\d+)\.?$/i)?.[1];
        return `El campo ${attribute} no puede superar ${maximum} caracteres.`;
    }

    if (/^unauthenticated\.?$/i.test(normalized)) {
        return 'Tu sesión terminó. Inicia sesión de nuevo.';
    }

    if (/^(the |unauthenticated\b|server error\b)/i.test(normalized)) {
        return 'No se pudo completar la solicitud. Revisa los datos e inténtalo de nuevo.';
    }

    return normalized;
}

export function getSpanishErrorMessage(error) {
    const messages = Object.values(error.errors || {}).flat();

    if (messages.length > 1) {
        return 'Hay varios campos por corregir. Revisa los avisos del formulario.';
    }

    return messages[0] || translateValidationMessage(error.message);
}
