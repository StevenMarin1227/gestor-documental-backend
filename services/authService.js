import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { generateToken } from "../config/jwt.js";

/**
 * Registrar un nuevo usuario
 */
export const registerUser = async (userData) => {
    const {
        nombre,
        identificacion,
        area,
        email,
        password,
        rol
    } = userData;

    // Validaciones
    if (
        !nombre ||
        !identificacion ||
        !area ||
        !email ||
        !password ||
        !rol
    ) {
        throw new Error("Todos los campos son obligatorios.");
    }

    // Verificar correo
    const emailExists = await User.findOne({
        email: email.toLowerCase().trim()
    });

    if (emailExists) {
        throw new Error("Ya existe un usuario registrado con este correo.");
    }

    // Verificar identificación
    const identificationExists = await User.findOne({
        identificacion: identificacion.trim()
    });

    if (identificationExists) {
        throw new Error("La identificación ya se encuentra registrada.");
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario
    const user = await User.create({
        nombre: nombre.trim(),
        identificacion: identificacion.trim(),
        area: area.trim(),
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        rol
    });

    return {
        id: user._id,
        nombre: user.nombre,
        identificacion: user.identificacion,
        area: user.area,
        email: user.email,
        rol: user.rol,
        estado: user.estado,
        createdAt: user.createdAt
    };
};

/**
 * Iniciar sesión
 */
export const loginUser = async ({ email, password }) => {

    if (!email || !password) {
        throw new Error("Correo y contraseña son obligatorios.");
    }

    const user = await User.findOne({
        email: email.toLowerCase().trim()
    });

    if (!user) {
        throw new Error("Usuario no encontrado.");
    }

    if (user.estado !== "activo") {
        throw new Error("El usuario se encuentra inactivo.");
    }

    const validPassword = await bcrypt.compare(
        password,
        user.password
    );

    if (!validPassword) {
        throw new Error("Credenciales incorrectas.");
    }

    const token = generateToken(user);

    return {

        token,

        user: {

            id: user._id,
            nombre: user.nombre,
            email: user.email,
            rol: user.rol,
            estado: user.estado

        }

    };

};

/**
 * Obtener todos los usuarios
 */
export const getAllUsers = async () => {

    return await User.find()
        .select("-password")
        .sort({
            createdAt: -1
        });

};

/**
 * Obtener usuario por ID
 */
export const getUser = async (id) => {

    const user = await User.findById(id)
        .select("-password");

    if (!user) {
        throw new Error("Usuario no encontrado.");
    }

    return user;

};

/**
 * Actualizar usuario
 */
export const updateUser = async (id, data) => {

    const user = await User.findById(id);

    if (!user) {
        throw new Error("Usuario no encontrado.");
    }

    user.nombre = data.nombre ?? user.nombre;
    user.area = data.area ?? user.area;
    user.rol = data.rol ?? user.rol;
    user.estado = data.estado ?? user.estado;

    await user.save();

    return user;

};

/**
 * Cambiar estado
 */
export const updateUserStatus = async (id) => {

    const user = await User.findById(id);

    if (!user) {
        throw new Error("Usuario no encontrado.");
    }

    user.estado =
        user.estado === "activo"
            ? "inactivo"
            : "activo";

    await user.save();

    return user.estado;

};