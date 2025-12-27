// COPY THIS CONTENT TO: src/components/CameraModal.jsx

import React, { useRef, useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
const { X, Camera } = LucideIcons;

export default function CameraModal({ onClose, onCapture }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Camera access denied. Please allow camera permission.');
      console.error('Camera error:', err);
    }
  };

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const captureImage = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0);
      const imageData = canvas.toDataURL('image/jpeg');
      
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      
      onCapture(imageData);
    }
  };

  const handleClose = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col">
      <div className="flex justify-between items-center p-4 bg-black bg-opacity-50">
        <h2 className="text-white text-lg font-semibold">Capture Medicine Image</h2>
        <button
          onClick={handleClose}
          className="text-white hover:text-gray-300 transition-colors"
          aria-label="Close camera"
        >
          <X size={28} />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center">
        {error ? (
          <div className="text-white text-center p-8">
            <p className="text-xl mb-4">{error}</p>
            <button
              onClick={handleClose}
              className="px-6 py-3 bg-primary hover:bg-green-600 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="max-w-full max-h-full"
          />
        )}
      </div>

      {!error && (
        <div className="p-6 flex justify-center">
          <button
            onClick={captureImage}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
            aria-label="Capture photo"
          >
            <Camera size={32} className="text-primary" />
          </button>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}