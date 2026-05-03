"use client";

import { useState, useRef } from "react";

export default function Home() {
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      setMessage("Please select an image first.");
      return;
    }

    setLoading(true);
    setMessage("Getting location...");

    if (!navigator.geolocation) {
      setMessage("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setMessage("Submitting report...");

        const formData = new FormData();
        formData.append("image", image);
        formData.append("latitude", latitude.toString());
        formData.append("longitude", longitude.toString());

        try {
          // Change to your deployed backend URL in production
          const response = await fetch("http://localhost:8000/api/submit", {
            method: "POST",
            body: formData,
          });

          if (response.ok) {
            setMessage("Report submitted successfully!");
            setImage(null);
            setImagePreview(null);
            if (fileInputRef.current) {
              fileInputRef.current.value = "";
            }
          } else {
            const errData = await response.json();
            setMessage(`Error: ${errData.detail || "Failed to submit"}`);
          }
        } catch (error) {
          setMessage("Network error occurred.");
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        setMessage(`Location error: ${error.message}`);
        setLoading(false);
      }
    );
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-6 mt-10">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Report Civic Issue</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center">
            {imagePreview ? (
              <img 
                src={imagePreview} 
                alt="Preview" 
                className="w-full h-64 object-cover rounded-lg mb-4 shadow-sm"
              />
            ) : (
              <div 
                className="w-full h-64 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center bg-gray-50 mb-4 cursor-pointer hover:bg-gray-100 transition"
                onClick={() => fileInputRef.current?.click()}
              >
                <svg className="w-12 h-12 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span className="text-gray-500 font-medium">Tap to take a photo</span>
              </div>
            )}
            
            <input 
              type="file" 
              accept="image/*" 
              capture="environment" // Prioritizes rear camera on mobile devices
              className="hidden" 
              ref={fileInputRef}
              onChange={handleImageChange}
            />
            
            <button 
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg shadow-sm w-full border border-gray-300 transition"
            >
              {image ? "Retake Photo" : "Open Camera / Gallery"}
            </button>
          </div>

          <button 
            type="submit" 
            disabled={loading || !image}
            className={`w-full font-bold py-3 px-4 rounded-lg text-white flex justify-center items-center transition
              ${loading || !image ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg'}`}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : "Submit Report"}
          </button>

          {message && (
            <p className={`text-center text-sm font-medium p-3 rounded-lg ${message.toLowerCase().includes("error") ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
