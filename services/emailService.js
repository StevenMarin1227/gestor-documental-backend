import { sendMail } from "../config/mail.js";

import welcomeEmail from "../templates/emails/welcomeEmail.js";
import statusChangedEmail from "../templates/emails/statusChangedEmail.js";
import passwordResetEmail from "../templates/emails/passwordResetEmail.js";

/**
 * Enviar un correo personalizado.
 */
export const sendCustomEmail = async ({
    to,
    subject,
    html,
    text = ""
}) => {

    return await sendMail({
        to,
        subject,
        html,
        text
    });

};

/**
 * Enviar correo de bienvenida.
 */
export const sendWelcomeEmail = async (user) => {

    const html = welcomeEmail(user);

    return await sendMail({

        to: user.email,

        subject: "Bienvenido al Gestor Documental",

        html

    });

};

/**
 * Enviar correo cuando cambia el estado del usuario.
 */
export const sendStatusChangedEmail = async (user) => {

    const html = statusChangedEmail(user);

    return await sendMail({

        to: user.email,

        subject: "Actualización del Estado de la Cuenta",

        html

    });

};

/**
 * Enviar correo de restablecimiento de contraseña.
 */
export const sendPasswordResetEmail = async (
    user,
    temporaryPassword
) => {

    const html = passwordResetEmail(
        user,
        temporaryPassword
    );

    return await sendMail({

        to: user.email,

        subject: "Restablecimiento de Contraseña",

        html

    });

};