import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { Button } from './ui/button';

const ImageUploader = ({ currentImage, onImageChange, label, id }) => {
  const [preview, setPreview] = useState(currentImage);
  const [isHovered, setIsHovered] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        if (onImageChange) {
          onImageChange(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setPreview(currentImage);
    if (onImageChange) {
      onImageChange(currentImage);
    }
  };

  return (
    <div 
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={preview}
        alt={label}
        className="w-full h-full object-cover"
      />
      {isHovered && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-3 transition-all">
          <label htmlFor={id} className="cursor-pointer">
            <div className="bg-revit-orange hover:bg-revit-orange-dark text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all">
              <Upload className="w-5 h-5" />
              <span className="font-semibold">Substituir Print</span>
            </div>
          </label>
          <input
            id={id}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
          {preview !== currentImage && (
            <Button
              onClick={handleRemoveImage}
              variant="destructive"
              size="sm"
              className="flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Restaurar
            </Button>
          )}
        </div>
      )}
      <div className="absolute top-2 left-2 bg-revit-blue text-white text-xs px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        Passe o mouse para substituir
      </div>
    </div>
  );
};

export default ImageUploader;
