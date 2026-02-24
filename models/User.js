import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  identificacion: { type: String, required: true },
  area: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  rol: { type: String, enum: ["admin", "consulta"], required: true },
  estado: { type: String, enum: ["activo", "inactivo"], default: "activo" }
}, { timestamps: true });

export default mongoose.model("User", userSchema);