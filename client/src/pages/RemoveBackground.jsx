import React, { useContext, useState, useRef } from "react";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";

const RemoveBackground = () => {
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const { removeBgImage, credit, user, setShowLogin } = useContext(AppContext);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image file");
        return;
      }
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResultImage(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      toast.error("Please select an image first");
      return;
    }

    if (!user) {
      setShowLogin(true);
      return;
    }

    setLoading(true);
    const result = await removeBgImage(image);
    if (result) {
      setResultImage(result);
    }
    setLoading(false);
  };

  const handleReset = () => {
    setImage(null);
    setPreviewUrl(null);
    setResultImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <section className="min-h-[85vh] flex items-center py-8">
      <div className="w-full max-w-7xl mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Upload Form */}
          <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-lg border-2 border-purple-200 rounded-3xl p-8 sm:p-10 shadow-xl">
            <header className="mb-8 space-y-2">
              <p className="text-sm font-bold text-purple-600 uppercase tracking-wide flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></span>
                Background Removal
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Remove Background from Image
              </h1>
              <p className="text-base text-gray-600 font-medium">
                {user ? `You have ${credit || 0} credit${credit === 1 ? "" : "s"} remaining` : "Login to use this feature"}
              </p>
            </header>

            {/* File Upload */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Upload Image
              </label>
              <div className="relative">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                  disabled={loading}
                />
                <label
                  htmlFor="file-upload"
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-purple-300 rounded-2xl cursor-pointer hover:border-purple-500 transition-all duration-200 bg-purple-50/50"
                >
                  {previewUrl ? (
                    <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain rounded-xl" />
                  ) : (
                    <div className="text-center">
                      <div className="text-5xl mb-3">📁</div>
                      <p className="text-sm font-medium text-purple-700">Click to upload image</p>
                      <p className="text-xs text-gray-500 mt-1">PNG, JPG, WEBP up to 10MB</p>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                type="submit"
                disabled={loading || !image}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 px-10 py-4 text-base font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-lg shadow-purple-300 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
              >
                {loading ? "Processing..." : "Remove Background"}
              </button>
              {(image || resultImage) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full border-2 border-purple-300 bg-white px-8 py-4 text-base font-bold text-purple-700 hover:bg-purple-50 hover:border-purple-400 transition-all duration-200"
                >
                  Start Over
                </button>
              )}
            </div>
          </form>

          {/* Result Preview */}
          <div className="relative rounded-3xl border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-8 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <p className="text-base font-bold text-purple-700 flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></span>
                Result {resultImage && "• Ready"}
              </p>
              {resultImage && (
                <a
                  href={resultImage}
                  download="background-removed.png"
                  className="text-sm font-bold uppercase tracking-wide bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full hover:scale-105 transition-transform duration-200 shadow-md"
                >
                  Download
                </a>
              )}
            </div>

            <div className="aspect-square overflow-hidden rounded-2xl border-2 border-purple-300 bg-white flex items-center justify-center shadow-inner">
              {resultImage ? (
                <img src={resultImage} alt="Result" className="w-full h-full object-contain" />
              ) : (
                <div className="text-center text-gray-400">
                  <div className="text-6xl mb-4">🎭</div>
                  <p className="text-sm font-medium">Your result will appear here</p>
                </div>
              )}
            </div>

            {/* Status */}
            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.2em] text-purple-600 font-bold mb-3">
                Status
              </p>
              <div className="h-3 w-full overflow-hidden rounded-full bg-purple-100 border border-purple-200">
                <span
                  className={`block h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500 ${
                    loading ? "w-full animate-pulse" : resultImage ? "w-full" : "w-0"
                  }`}
                />
              </div>
              <p className="mt-3 text-sm text-gray-700 font-medium">
                {loading ? "Removing background..." : resultImage ? "Background removed! Download or process another." : "Upload an image to get started."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RemoveBackground;
