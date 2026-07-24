import jwt from "jsonwebtoken";

const JWT_EXPIRES_IN = "2h";

/**
 * Genera un token JWT para un usuario.
 */
export const generateToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            rol: user.rol
        },
        process.env.JWT_SECRET,
        {
            expiresIn: JWT_EXPIRES_IN
        }
    );
};

/**
 * Verifica un token JWT.
 */
export const verifyToken = (token) => {
    return jwt.verify(
        token,
        process.env.JWT_SECRET
    );
};