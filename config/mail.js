import nodemailer from "nodemailer";

/**
 * Configuración del transporte SMTP.
 * Las credenciales se toman desde el archivo .env
 */
const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT),
    secure: process.env.MAIL_SECURE === "true",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

/**
 * Verifica la conexión con el servidor SMTP.
 */
export const verifyMailConnection = async () => {
    try {

        await transporter.verify();

        console.log("✅ Servidor SMTP conectado correctamente.");

    } catch (error) {

        console.error("❌ Error al conectar con el servidor SMTP.");
        console.error(error.message);

    }
};

/**
 * Envía un correo electrónico.
 */
export const sendMail = async ({
    to,
    subject,
    html,
    text = ""
}) => {

    return await transporter.sendMail({
        from: `"Gestor Documental" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        text,
        html
    });

};

export default transporter;