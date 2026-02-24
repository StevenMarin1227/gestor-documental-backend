import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

/* CREAR USUARIO */
export const register = async (req, res) => {
  try {
    const { nombre, identificacion, area, email, password, rol } = req.body;

    // Validación de campos obligatorios
    if (!nombre || !identificacion || !area || !email || !password || !rol) {
      return res.status(400).json({ msg: "Todos los campos son obligatorios" });
    }

    // Validar email existente
    const existe = await User.findOne({ email });
    if (existe) {
      return res.status(400).json({ msg: "El usuario ya existe" });
    }

    // Encriptar contraseña
    const salt = bcrypt.genSaltSync(10);
    const passwordHash = bcrypt.hashSync(password, salt);

    // Crear usuario
    const user = await User.create({
      nombre,
      identificacion,
      area,
      email,
      password: passwordHash,
      rol
    });

    // Enviar correo al usuario creado con la contraseña
    await enviarCorreoBienvenida(email, nombre, password);

    // Respuesta
    return res.json({
      msg: "Usuario creado correctamente",
      user: {
        id: user._id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol,
        area: user.area,
        identificacion: user.identificacion,
        estado: user.estado
      }
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error en el servidor" });
  }
};

/* LOGIN */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "Usuario no encontrado" });

    const valido = bcrypt.compareSync(password, user.password);
    if (!valido) return res.status(400).json({ msg: "Credenciales incorrectas" });

    const token = jwt.sign(
      { id: user._id, rol: user.rol },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    return res.json({
      msg: "Login exitoso",
      token,
      user: {
        id: user._id,
        email: user.email,
        rol: user.rol,
        nombre: user.nombre
      }
    });

  } catch (error) {
    res.status(500).json({ msg: "Error en el servidor" });
  }
};

/* LISTAR USUARIOS */
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return res.json(users);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener usuarios" });
  }
};

/* FUNCIÓN DE ENVÍO DE CORREO */
async function enviarCorreoBienvenida(email, nombre, password) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  await transporter.sendMail({
    from: "Gestor Documental <no-reply@gestor.com>",
    to: email,
    subject: "Tu usuario ha sido creado",
    html: `
      <h3>Hola ${nombre},</h3>
      <p>Tu cuenta en el Gestor Documental ha sido creada correctamente.</p>
      <p><strong>Usuario:</strong> ${email}</p>
      <p><strong>Contraseña:</strong> ${password}</p>
      <hr>
      <p>Por seguridad, cambia la contraseña al iniciar sesión.</p>
    `
  });
}