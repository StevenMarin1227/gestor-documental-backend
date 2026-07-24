import baseTemplate from "./baseTemplate.js";

/**
 * Plantilla para informar el cambio de estado de un usuario.
 */
const statusChangedEmail = (user) => {

    const estadoColor =
        user.estado === "activo"
            ? "#16a34a"
            : "#dc2626";

    const estadoTexto =
        user.estado === "activo"
            ? "ACTIVO"
            : "INACTIVO";

    const content = `

        <p>

            Hola <strong>${user.nombre}</strong>,

        </p>

        <p>

            Queremos informarte que el estado de tu cuenta dentro del
            <strong>Gestor Documental</strong> ha sido actualizado.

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
                <td><strong>Nuevo estado</strong></td>
                <td>

                    <strong style="color:${estadoColor};">

                        ${estadoTexto}

                    </strong>

                </td>
            </tr>

        </table>

        <br>

        <p>

            ${
                user.estado === "activo"
                    ? "Tu cuenta ya se encuentra habilitada para acceder nuevamente al sistema."
                    : "Mientras tu cuenta permanezca inactiva no podrás iniciar sesión en el sistema."
            }

        </p>

        <p>

            Si consideras que este cambio no corresponde o tienes alguna inquietud,
            comunícate con el administrador del sistema.

        </p>

    `;

    return baseTemplate({

        title: "Actualización del Estado de la Cuenta",

        content

    });

};

export default statusChangedEmail;