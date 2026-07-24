import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

import User from "../models/User.js";

dotenv.config();

async function resetPassword() {
    try {

        console.log("Conectando a MongoDB...");

        await mongoose.connect(process.env.MONGO_URI);

        console.log("Conectado.");

        const email = "steven.marin1227@gmail.com";

        const nuevaPassword = "Admin123*";

        const hash = await bcrypt.hash(
            nuevaPassword,
            10
        );

        const resultado = await User.findOneAndUpdate(
            { email },
            { password: hash },
            { new: true }
        );

        if (!resultado) {

            console.log("Usuario no encontrado.");

            process.exit();

        }

        console.log("----------------------------------");

        console.log("Contraseña actualizada.");

        console.log("Usuario:", email);

        console.log("Nueva contraseña:", nuevaPassword);

        console.log("----------------------------------");

        process.exit();

    } catch (error) {

        console.error(error);

        process.exit(1);

    }
}

resetPassword();