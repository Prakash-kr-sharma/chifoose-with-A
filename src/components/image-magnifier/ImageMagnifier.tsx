import React, { useState } from 'react';
import './ImageMagnifier.css';

type ImageMagnifierProps = {
  imageSrc: string;
  zoomScale: number;
};

const ImageMagnifier: React.FC<ImageMagnifierProps> = ({ imageSrc, zoomScale }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Update the mouse position when hovering over the image
  const handleMouseMove = (event: React.MouseEvent) => {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - left) / width) * 100;
    const y = ((event.clientY - top) / height) * 100;

    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);  // Show magnifier and cursor
  };

  const handleMouseLeave = () => {
    setIsHovered(false); // Hide magnifier and cursor
  };

  return (
    <div className="image-magnifier-wrapper">
      {/* Main image */}
      <div
        className="image-container"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <img src={imageSrc} alt="Magnifier" className="image" />
        
        {/* Cursor Position - Square Mask */}
        {isHovered && (
          <div
            className="cursor-position"
            style={{
              left: `${mousePosition.x}%`,
              top: `${mousePosition.y}%`,
              width: '50px',  // Width of the cursor square mask
              height: '50px', // Height of the cursor square mask
              transform: 'translate(-50%, -50%)', // Center the cursor position on the image
            }}
          />
        )}
      </div>

      {/* Magnified portion - shown only when hovered */}
      {isHovered && (
        <div
          className="magnifier"
          style={{
            backgroundImage: `url(${imageSrc})`,
            backgroundSize: `${zoomScale * 100}%`,
            backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
            width: '500px', // Magnifier size
            height: '300px', // Magnifier size
          }}
        />
      )}
    </div>
  );
};

export default ImageMagnifier;
