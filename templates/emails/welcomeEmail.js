import baseTemplate from "./baseTemplate.js";

/**
 * Plantilla de correo de bienvenida.
 */
const welcomeEmail = (user) => {

    const content = `

        <p>Hola <strong>${user.nombre}</strong>,</p>

        <p>

            Nos complace darte la bienvenida al
            <strong>Gestor Documental</strong>.

        </p>

        <p>

            Tu cuenta fue creada correctamente y ya puedes acceder al sistema.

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

            <tr>
                <td><strong>Rol asignado</strong></td>
                <td>${user.rol}</td>
            </tr>

        </table>

        <br>

        <p>

            Si tienes alguna duda sobre el funcionamiento del sistema,
            comunícate con el administrador.

        </p>

        <p>

            ¡Bienvenido!

        </p>

    `;

    return baseTemplate({

        title: "Bienvenido al Gestor Documental",

        content

    });

};

export default welcomeEmail;