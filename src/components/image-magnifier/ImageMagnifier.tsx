import React, { useState } from 'react';
import styles from './ImageMagnifier.module.css';

type ImageMagnifierProps = {
  imageSrc: string;
  zoomScale: number;
};

const ImageMagnifier: React.FC<ImageMagnifierProps> = ({ imageSrc, zoomScale }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent) => {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - left) / width) * 100;
    const y = ((event.clientY - top) / height) * 100;

    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <div className={styles['image-magnifier-wrapper']}>
      <div
        className={styles['image-container']}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <img src={imageSrc} alt="Magnifier" className={styles.image} />

        {isHovered && (
          <div
            className={styles['cursor-position']}
            style={{
              left: `${mousePosition.x}%`,
              top: `${mousePosition.y}%`,
              width: '50px',
              height: '50px',
              transform: 'translate(-50%, -50%)',
            }}
          />
        )}
      </div>

      {isHovered && (
        <div
          className={styles.magnifier}
          style={{
            backgroundImage: `url(${imageSrc})`,
            backgroundSize: `${zoomScale * 100}%`,
            backgroundPosition: `${mousePosition.x}% ${mousePosition.y}%`,
            width: '500px',
            height: '300px',
          }}
        />
      )}
    </div>
  );
};

export default ImageMagnifier;
