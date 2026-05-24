"use client";
import { useState } from "react";
import ImageUploader from "@/components/ImageUploader"
import Result from "@/components/Result"

export default function Home() {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<{
    predicted_class: string;
    probability: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageSelect = (file: File, preview: string) => {
    setImage(file);
    setPreview(preview);
    setResult(null);
  };

  const handlePredict = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", image);

      const res = await fetch("/api/predict", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "prediction failed");

      setResult(data);
    } catch (err) {
      console.error("something went wrong ", err);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () =>{
    setImage(null)
    setPreview(null)
    setResult(null)
  }

return (
  <main className="min-h-screen bg-white">
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="mb-12 text-center">
        <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-4">
          AI Powered
        </span>
        <h1 className="text-4xl font-bold text-gray-900 mb-3 leading-tight">
          Skin Disease <span className="text-red-600">Classifier</span>
        </h1>
        <p className="text-gray-500 text-base">
          Upload a photo of a skin condition and get an instant AI prediction.
        </p>
      </div>

      <ImageUploader
        preview={preview}
        onImageSelect={handleImageSelect}
        handlePredict={handlePredict}
        handleReset={handleReset}
        loading={loading}
      />

      {result && <Result result={result} />}
    </div>
  </main>
)
}
