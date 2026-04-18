import 'dotenv/config';
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json({ limit: "20mb" }));

const API_TOKEN = process.env.API_TOKEN; // 

app.post("/generate", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.replicate.com/v1/models/black-forest-labs/flux-2-pro/predictions",
      {
        method: "POST",
        headers: {
          Authorization: API_TOKEN,
          "Content-Type": "application/json",
          "Prefer": "wait" // 👈 clave: espera resultado directamente
        },
        body: JSON.stringify({
          input: {
            prompt:
              "extend the image vertically to 4:5, continue background naturally, keep subject unchanged, realistic",
            input_images: [req.body.image], // 👈 así se manda la imagen
            aspect_ratio: "4:5",
            output_format: "png"
          }
        })
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "error generando imagen" });
  }
});

app.listen(5000, () => console.log("Server running on 5000"));