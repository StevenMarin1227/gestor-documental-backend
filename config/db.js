import mongoose from "mongoose";

const connectDB = async () => {
  try {

    console.log("================================");
    console.log(process.env.MONGO_URI);
    console.log("================================");

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Conectado correctamente!");

  } catch (error) {
    console.error("Error al conectar MongoDB:", error);
    process.exit(1);
  }
};

export default connectDB;