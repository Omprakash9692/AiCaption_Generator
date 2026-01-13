import { useRef } from "react";
import { useState } from "react";
import Navbar from "../components/Navbar";
import imageCompression from "browser-image-compression";

export default function Dashboard() {
  const fileRef = useRef(null);
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState("");
  const [cloudImage, setCloudImage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;

    const compressed = await imageCompression(file, {
      maxSizeMB: 0.7,
      maxWidthOrHeight: 1024,
      useWebWorker: true,
    });

    setImage(compressed);
    setPreview(URL.createObjectURL(compressed));
    setCaption("");
    setCloudImage("");
  }
  async function uploadImage() {
    if (!image) return alert("Please select an image");

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("image", image);
      formData.append("prompt", prompt);

      const res = await fetch("http://localhost:3000/images/upload", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setCaption(data.image.caption);
      setCloudImage(data.image.imageUrl);

      // 🔥 clear upload area
      setImage(null);
      setPreview(null);
      setPrompt("");
      if (fileRef.current) fileRef.current.value = "";
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">
        {/* Upload */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Upload Image</h2>

          <label className="border-2 border-dashed rounded-xl h-56 flex flex-col justify-center items-center cursor-pointer hover:border-violet-500">
            <input
              ref={fileRef}
              type="file"
              hidden
              accept="image/*"
              onChange={handleImage}
            />

            {!preview ? (
              <>
                <p className="text-gray-400">Click to upload image</p>
                <p className="text-xs text-gray-300">PNG, JPG up to 5MB</p>
              </>
            ) : (
              <img
                src={preview}
                alt="preview"
                className="h-full object-contain"
              />
            )}
          </label>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Caption style (optional)
            </label>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Eg: Funny Instagram caption with emojis"
              className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>

          <button
            onClick={uploadImage}
            disabled={loading}
            className={`mt-4 w-full flex items-center justify-center gap-2 
  bg-violet-600 hover:bg-violet-700 text-white py-2 rounded-lg 
  ${loading && "opacity-70 cursor-not-allowed"}`}
          >
            {loading && (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            )}
            {loading ? "Generating caption..." : "Upload & Generate Caption"}
          </button>
        </div>

        {/* Result */}

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold">
              AI
            </div>
            <div>
              <p className="font-semibold text-sm">caption.ai</p>
              <p className="text-xs text-gray-400">AI Generator</p>
            </div>
          </div>

          {/* Image */}
          {cloudImage ? (
            <div className="w-full bg-black flex justify-center items-center max-h-[420px]">
              <img
                src={cloudImage}
                alt="post"
                className="object-contain max-h-[420px] w-full"
              />
            </div>
          ) : (
            <div className="h-72 flex items-center justify-center text-gray-400">
              Uploaded image will appear here
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between items-center px-4 py-3 text-xl">
            <div className="flex gap-4">
              <span className="cursor-pointer hover:scale-110 transition">
                ❤️
              </span>
              <span className="cursor-pointer hover:scale-110 transition">
                💬
              </span>
              <span className="cursor-pointer hover:scale-110 transition">
                📤
              </span>
            </div>
            <span className="cursor-pointer hover:scale-110 transition">
              🔖
            </span>
          </div>

          {/* Caption */}
          <div className="px-4 pb-4">
            {caption ? (
              <p className="text-sm leading-relaxed">
                <span className="font-semibold mr-2">caption.ai</span>
                {caption}
              </p>
            ) : (
              <p className="text-sm text-gray-400">
                AI generated caption will appear here.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
