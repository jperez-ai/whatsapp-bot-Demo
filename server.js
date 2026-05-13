import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static("public"));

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
        "Nuestros precios varían según el servicio requerido. ¿Qué servicio deseas consultar?";

    } else if (
      text.includes("horario") ||
      text.includes("hora")
    ) {

      reply =
        "Nuestro horario de atención es de lunes a viernes de 8:00am a 6:00pm.";

    } else if (
      text.includes("servicio")
    ) {

      reply =
        "Ofrecemos desarrollo web, automatización, chatbots con IA y soluciones digitales.";

    } else if (
      text.includes("contacto")
    ) {

      reply =
        "Puedes comunicarte con nuestro equipo a través de WhatsApp o correo electrónico.";

    } else if (
      text.includes("gracias")
    ) {

      reply =
        "Con mucho gusto 😊 Estamos para ayudarte.";

    } else {

      reply =
        "Entiendo tu consulta. Un asesor de GaliaTech te responderá pronto.";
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

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});