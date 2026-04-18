import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFiles = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const processImages = async () => {
  setLoading(true);

  for (let file of files) {
    const base64 = await toBase64(file);

    const response = await axios.post("http://localhost:5000/generate", {
  image: base64
});

const imageUrl = response.data.output?.[0];

if (imageUrl) {
  const a = document.createElement("a");
  a.href = imageUrl;
  a.download = "expanded.png";
  a.click();
}
  }

  setLoading(false);
};

  return (
    <div style={{ padding: 20 }}>
      <h1>Expandir imágenes 4:5</h1>

      <input
        type="file"
        multiple
        webkitdirectory="true"
        onChange={handleFiles}
      />

      <button onClick={processImages}>
        {loading ? "Procesando..." : "Procesar"}
      </button>
    </div>
  );
}

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  });

const createMask = async (base64) => {
  const img = new Image();
  img.src = base64;

  await new Promise((res) => (img.onload = res));

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const width = img.width;
  const newHeight = (width * 5) / 4;

  canvas.width = width;
  canvas.height = newHeight;

  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, width, newHeight);

  const offset = (newHeight - img.height) / 2;
  ctx.fillStyle = "black";
  ctx.fillRect(0, offset, width, img.height);

  return canvas.toDataURL();
};
