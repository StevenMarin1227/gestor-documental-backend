const MESSAGES = {

    AUTH: {
        LOGIN_SUCCESS: "Inicio de sesión exitoso.",
        INVALID_CREDENTIALS: "Credenciales incorrectas.",
        USER_NOT_FOUND: "Usuario no encontrado.",
        USER_INACTIVE: "El usuario se encuentra inactivo.",
        TOKEN_INVALID: "Token inválido.",
        TOKEN_REQUIRED: "Debe iniciar sesión."
    },

    USER: {
        CREATED: "Usuario creado correctamente.",
        UPDATED: "Usuario actualizado correctamente.",
        STATUS_UPDATED: "Estado del usuario actualizado correctamente.",
        EMAIL_EXISTS: "Ya existe un usuario registrado con este correo.",
        IDENTIFICATION_EXISTS: "La identificación ya se encuentra registrada."
    },

    GENERAL: {
        REQUIRED_FIELDS: "Todos los campos son obligatorios.",
        INTERNAL_ERROR: "Error interno del servidor.",
        NOT_FOUND: "Recurso no encontrado."
    }

};

export default Object.freeze(MESSAGES);