import React from 'react';

interface ThreeDGalleryProps {
  images?: string[];
  imageWidth?: number;
  imageHeight?: number;
  rotateSpeed?: number;
  pauseOnHover?: boolean;
  translateZ?: number;
  borderRadius?: number;
  showBackface?: boolean;
}

const defaultImages = [
  "https://picsum.photos/400/250?random=1",
  "https://picsum.photos/400/250?random=2",
  "https://picsum.photos/400/250?random=3",
  "https://picsum.photos/400/250?random=4",
  "https://picsum.photos/400/250?random=5",
  "https://picsum.photos/400/250?random=6",
  "https://picsum.photos/400/250?random=7",
  "https://picsum.photos/400/250?random=8",
];

const ThreeDGallery: React.FC<ThreeDGalleryProps> = ({
  images = defaultImages,
  imageWidth = 280,
  imageHeight = 175,
  rotateSpeed = 30,
  pauseOnHover = true,
  translateZ = 400,
  borderRadius = 10,
  showBackface = true,
}) => {
  const totalItems = Math.max(images.length, 8);
  const spreadAngle = 360 / totalItems;

  const filledImages = [
    ...images,
    ...Array.from(
      { length: Math.max(0, totalItems - images.length) },
      (_, i) => `https://picsum.photos/400/250?random=${i + images.length}`
    ),
  ];

  const styleSheet = `
    @keyframes rotation {
      from { transform: rotateY(0deg); }
      to { transform: rotateY(360deg); }
    }

    .carousel {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      transform-style: preserve-3d;
      transform-origin: center center;
      animation: rotation ${rotateSpeed}s infinite linear;
      animation-play-state: running;
    }

    ${pauseOnHover ? `
    .carousel-container:hover .carousel {
      animation-play-state: paused;
    }` : ''}

    .carousel figure {
      position: absolute;
      margin: 0;
      top: 50%;
      left: 50%;
      transform-origin: center center;
      overflow: hidden;
      transition: transform 0.5s ease, filter 0.5s ease;
      backface-visibility: ${showBackface ? "visible" : "hidden"};
      -webkit-backface-visibility: ${showBackface ? "visible" : "hidden"};
      box-shadow: 0 10px 20px rgba(0,0,0,0.3), 0 6px 6px rgba(0,0,0,0.25);
    }
    
    .carousel figure:hover {
        transform: scale(1.1) !important;
    }

    .carousel figure img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: filter 0.5s ease;
      cursor: pointer;
      backface-visibility: ${showBackface ? "visible" : "hidden"};
      -webkit-backface-visibility: ${showBackface ? "visible" : "hidden"};
    }
    
    .carousel-container:hover .carousel figure:not(:hover) {
        filter: grayscale(80%) brightness(0.6);
    }
  `;

  return (
    <div
      className="carousel-container"
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        perspective: "1200px",
        overflow: "visible",
      }}
    >
      <style>{styleSheet}</style>
      <div className="carousel">
        {filledImages.map((src, index) => {
          const angle = index * spreadAngle;
          const initialTransform = `
            rotateY(${angle}deg)
            translateZ(${translateZ}px)
          `;
          return (
            <figure
              key={index}
              style={{
                width: imageWidth,
                height: imageHeight,
                transform: `translate(-50%, -50%) ${initialTransform}`,
                borderRadius: `${borderRadius}px`,
              }}
            >
              <img
                src={src}
                alt={`carousel-item-${index}`}
                style={{ borderRadius: `${borderRadius}px` }}
              />
            </figure>
          );
        })}
      </div>
    </div>
  );
};

export default ThreeDGallery;
