import mongoose from "mongoose"

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    throw new Error("MONGODB_URI não definida. Copie server/.env.example para server/.env e preencha.")
  }
  mongoose.set("strictQuery", true)
  await mongoose.connect(uri)
  console.log(`MongoDB conectado: ${mongoose.connection.host}`)
}
