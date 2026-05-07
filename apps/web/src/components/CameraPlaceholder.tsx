'use client';

import { useState } from 'react';

export function CameraPlaceholder() {
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleCapture = () => {
    setIsCapturing(true);
    // Simulate capture delay
    setTimeout(() => {
      setCapturedImage(
        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"%3E%3Crect fill="%23667eea" width="400" height="400"/%3E%3Ccircle cx="200" cy="200" r="80" fill="%23764ba2"/%3E%3Ccircle cx="170" cy="180" r="15" fill="%23fff"/%3E%3Ccircle cx="230" cy="180" r="15" fill="%23fff"/%3E%3Cpath d="M 180 240 Q 200 260 220 240" stroke="%23fff" stroke-width="3" fill="none"/%3E%3C/svg%3E'
      );
      setIsCapturing(false);
    }, 1000);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCapturedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleReset = () => {
    setCapturedImage(null);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative w-full max-w-md">
        <div className="aspect-square overflow-hidden rounded-2xl border-4 border-white/20 bg-black/50 backdrop-blur-sm">
          {capturedImage ? (
            <img
              src={capturedImage}
              alt="Captured"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <div className="mb-4 text-6xl">📷</div>
                <p className="text-white/60">Camera placeholder</p>
              </div>
            </div>
          )}
        </div>

        {isCapturing && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/30 border-t-white"></div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 w-full max-w-md">
        {!capturedImage ? (
          <>
            <button
              onClick={handleCapture}
              disabled={isCapturing}
              className="btn-primary w-full disabled:opacity-50"
            >
              {isCapturing ? 'Capturing...' : 'Capture Photo'}
            </button>

            <label className="btn-secondary w-full cursor-pointer text-center">
              Upload Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
            </label>
          </>
        ) : (
          <>
            <button onClick={handleReset} className="btn-secondary w-full">
              Retake Photo
            </button>

            <button className="btn-primary w-full">Analyze & Find Matches</button>
          </>
        )}
      </div>
    </div>
  );
}
