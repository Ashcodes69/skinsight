"use client";
import { useState, useRef, DragEvent, ChangeEvent } from "react";

interface Props {
  onImageSelect: (file: File, preview: string) => void;
  preview: string | null;
  handlePredict: () => void;
  handleReset: () => void;
  loading: boolean;
}

export default function ImageUploader({
  onImageSelect,
  preview,
  handlePredict,
  handleReset,
  loading,
}: Props) {
  // const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    onImageSelect(file, URL.createObjectURL(file));
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    // setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <>
      {!preview ? (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-red-200 rounded-2xl p-16 text-center cursor-pointer hover:border-red-400 hover:bg-red-50 transition-all duration-200 group"
        >
          <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-red-200 transition-colors">
            <svg
              className="w-8 h-8 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <p className="text-gray-700 font-medium mb-1">Drop your image here</p>
          <p className="text-gray-400 text-sm">
            or click to browse — JPG, PNG supported
          </p>
          <input
            ref={inputRef}
            id="fileInput"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </div>
      ) : (
        <div className="rounded-2xl overflow-hidden border border-red-100 shadow-sm">
          <img
            src={preview}
            alt="Preview"
            className="w-full object-cover max-h-80"
          />
          <div className="p-4 bg-white flex gap-3">
            <button
              onClick={handlePredict}
              disabled={loading}
              className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
            >
              {loading ? "Analyzing..." : "Analyze Image"}
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-3 border border-red-200 hover:bg-red-50 text-red-600 font-medium rounded-xl transition-colors duration-200"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </>
  );
}
