import 'dotenv/config';
import express from "express";
import cors from "cors";
import Replicate from "replicate";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.post("/generate", async (req, res) => {
  const input = {
    prompt: "extend the image vertically to 4:5, continue background naturally, keep subject unchanged, realistic",
    resolution: "1 MP",
    aspect_ratio: "4:5",
    input_images: [req.body.image],
    output_format: "png",
    output_quality: 80,
    safety_tolerance: 2
  };

  const output = await replicate.run("black-forest-labs/flux-2-pro", { input });
  res.json({ url: output });
});

app.listen(5000, () => console.log("Server running on 5000"));