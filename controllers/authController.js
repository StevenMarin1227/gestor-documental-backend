import * as authService from "../services/authService.js";

/**
 * Registrar usuario
 */
export const register = async (req, res) => {
    try {

        const user = await authService.registerUser(req.body);

        res.status(201).json({
            success: true,
            message: "Usuario registrado correctamente.",
            data: user
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

/**
 * Iniciar sesión
 */
export const login = async (req, res) => {
    try {

        const result = await authService.loginUser(req.body);

        res.status(200).json({
            success: true,
            message: "Inicio de sesión exitoso.",
            ...result
        });

    } catch (error) {

        res.status(401).json({
            success: false,
            message: error.message
        });

    }
};

/**
 * Obtener todos los usuarios
 */
export const getUsers = async (req, res) => {
    try {

        const users = await authService.getAllUsers();

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

/**
 * Obtener usuario por ID
 */
export const getUserById = async (req, res) => {
    try {

        const user = await authService.getUser(req.params.id);

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (error) {

        res.status(404).json({
            success: false,
            message: error.message
        });

    }
};

/**
 * Actualizar usuario
 */
export const updateUser = async (req, res) => {
    try {

        const user = await authService.updateUser(
            req.params.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Usuario actualizado correctamente.",
            data: user
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

/**
 * Cambiar estado del usuario
 */
export const updateUserStatus = async (req, res) => {
    try {

        const estado = await authService.updateUserStatus(
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: `Usuario ${estado} correctamente.`,
            estado
        });

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};