import baseTemplate from "./baseTemplate.js";

/**
 * Plantilla para el restablecimiento de contraseña.
 */
const passwordResetEmail = (user, temporaryPassword) => {

    const content = `

        <p>

            Hola <strong>${user.nombre}</strong>,

        </p>

        <p>

            Hemos generado una nueva contraseña temporal para que puedas acceder nuevamente al
            <strong>Gestor Documental</strong>.

        </p>

        <table>

            <tr>
                <td><strong>Nombre</strong></td>
                <td>${user.nombre}</td>
            </tr>

            <tr>
                <td><strong>Correo electrónico</strong></td>
                <td>${user.email}</td>
            </tr>

        </table>

        <br>

        <div style="
            background:#f4f6f9;
            border:1px solid #d1d5db;
            border-radius:8px;
            padding:20px;
            text-align:center;
            margin:25px 0;
        ">

            <p style="
                margin:0;
                font-size:14px;
                color:#666;
            ">
                Contraseña temporal
            </p>

            <p style="
                font-size:28px;
                font-weight:bold;
                letter-spacing:2px;
                color:#1e3a8a;
                margin:15px 0 0;
            ">
                ${temporaryPassword}
            </p>

        </div>

        <p>

            Por motivos de seguridad, esta contraseña es temporal.

        </p>

        <p>

            Te recomendamos iniciar sesión cuanto antes y cambiarla inmediatamente desde tu perfil.

        </p>

        <p>

            Si no solicitaste este cambio, comunícate con el administrador del sistema.

        </p>

    `;

    return baseTemplate({

        title: "Restablecimiento de Contraseña",

        content

    });

};

export default passwordResetEmail;