import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.post("/chat", async (req, res) => {

  try {

    const { message } = req.body;

    let reply = "";

    const text = message.toLowerCase();

    if (
      text.includes("hola") ||
      text.includes("buenas")
    ) {

      reply =
        "Hola 👋 Bienvenido a GaliaTech. ¿Cómo puedo ayudarte hoy?";

    } else if (
      text.includes("precio") ||
      text.includes("coste") ||
      text.includes("valor")
    ) {

      reply =
        "Nuestros precios varían según el servicio requerido.";

    } else if (
      text.includes("horario")
    ) {

      reply =
        "Nuestro horario es de lunes a viernes de 8am a 6pm.";

    } else {

      reply =
        "Gracias por comunicarte con GaliaTech. Un asesor te ayudará pronto.";
    }

    res.json({
      reply,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Error del servidor",
    });
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});