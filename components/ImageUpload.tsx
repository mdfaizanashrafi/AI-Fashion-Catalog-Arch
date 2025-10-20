import React, { useState, useRef } from 'react';
import { GoogleGenAI, Modality } from "@google/genai";
import { blobToBase64 } from '../utils';
import { UploadIcon, CameraIcon, AiIcon } from './IconComponents';

const PROMPTS = [
  "Place this clothing item on a mannequin against a clean, minimalist studio background.",
  "Show this clothing item on a realistic model in a vibrant, urban street-style setting.",
  "Create a flat-lay photograph of this clothing item, professionally styled with complementary accessories on a rustic wooden surface.",
];

const ImageUpload: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setGeneratedImages([]);
      setError(null);
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const generateImage = async (ai: GoogleGenAI, prompt: string, imageBlob: File): Promise<string> => {
    const base64Data = await blobToBase64(imageBlob);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType: imageBlob.type } },
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const candidate = response?.candidates?.[0];

    if (!candidate || !candidate.content || !candidate.content.parts) {
      const blockReason = response?.promptFeedback?.blockReason;
      if (blockReason) {
        throw new Error(`Generation failed due to safety policy: ${blockReason}. Please try a different image.`);
      }
      throw new Error('AI failed to return an image. Please try again.');
    }

    for (const part of candidate.content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error('No image data found in the AI response.');
  };


  const handleGenerateClick = async () => {
    if (!imageFile) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      
      const imagePromises = PROMPTS.map(prompt => generateImage(ai, prompt, imageFile));
      
      const results = await Promise.all(imagePromises);

      setGeneratedImages(results);

    } catch (err) {
      console.error(err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetState = () => {
      setImageFile(null);
      setImageBase64(null);
      setGeneratedImages([]);
      setError(null);
      setIsLoading(false);
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur-md border border-blue-400/20 rounded-lg p-6 md:p-8 shadow-2xl shadow-blue-900/20 mb-12">
      <h2 className="text-2xl font-bold text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-teal-200">
        Live Demo: AI Catalog Generator
      </h2>
      <p className="text-center text-gray-400 mb-6">Upload a clothing image to see the AI in action.</p>

      {!imageBase64 && (
         <div className="border-2 border-dashed border-gray-600 rounded-lg p-12 text-center">
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            <input type="file" accept="image/*" capture="environment" ref={cameraInputRef} onChange={handleFileChange} className="hidden" />
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button onClick={() => fileInputRef.current?.click()} className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 transition-colors">
                    <UploadIcon className="w-5 h-5 mr-2" />
                    Upload from Gallery
                </button>
                <button onClick={() => cameraInputRef.current?.click()} className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-gray-500 text-base font-medium rounded-md shadow-sm text-gray-200 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500 transition-colors">
                    <CameraIcon className="w-5 h-5 mr-2" />
                    Use Camera
                </button>
            </div>
         </div>
      )}

      {imageBase64 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="flex flex-col items-center">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Your Image</h3>
                <img src={imageBase64} alt="Uploaded clothing" className="rounded-lg max-h-80 w-auto shadow-lg" />
            </div>
            <div className="flex flex-col items-center">
                <button 
                    onClick={handleGenerateClick}
                    disabled={isLoading}
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-md shadow-sm text-gray-900 bg-teal-400 hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-400 transition-transform transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed"
                >
                    <AiIcon className="w-6 h-6 mr-3 animate-pulse" />
                    {isLoading ? 'Generating...' : 'Generate Catalog'}
                </button>
                <button 
                    onClick={resetState}
                    className="mt-4 text-sm text-gray-400 hover:text-red-400 transition-colors"
                >
                    Choose a different image
                </button>
            </div>
        </div>
      )}
      
      {isLoading && (
        <div className="mt-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-teal-300"></div>
            <p className="mt-2 text-gray-300">Our AI stylist is creating variations...</p>
        </div>
      )}

      {error && <p className="mt-8 text-center text-red-400">{error}</p>}

      {generatedImages.length > 0 && (
        <div className="mt-10">
            <h3 className="text-xl font-bold text-center text-gray-200 mb-6">AI-Generated Catalog Variations</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {generatedImages.map((src, index) => (
                    <div key={index} className="bg-gray-800 p-2 rounded-lg shadow-lg">
                        <img src={src} alt={`Generated variation ${index + 1}`} className="rounded-md w-full h-auto object-cover"/>
                        <p className="text-xs text-center text-gray-400 mt-2">{PROMPTS[index]}</p>
                    </div>
                ))}
            </div>
        </div>
      )}

    </div>
  );
};

export default ImageUpload;