import express from "express";
import cors from "cors";
import userRoutes from "./routes/users.routes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas base
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
});
