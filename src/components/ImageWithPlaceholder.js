import React, { useState, useRef, useEffect } from 'react';

const ImageWithPlaceholder = ({ src, alt, className, loading = "lazy" }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const imgRef = useRef(null);

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
    // Set a generic food placeholder image from Unsplash
    setImgSrc("https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80");
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  return (
    <div className={className}>
      {isLoading && !hasError && (
        <div className="w-full h-full bg-gray-200 animate-pulse flex items-center justify-center">
          <span className="text-gray-500 text-sm">Loading...</span>
        </div>
      )}
      <img
        ref={imgRef}
        src={imgSrc}
        alt={alt}
        className={`${isLoading ? 'opacity-0' : 'opacity-100'} w-full h-full object-cover transition-opacity duration-300`}
        loading={loading}
        onError={handleError}
        onLoad={handleLoad}
      />
      {hasError && (
        <div className="w-full h-full bg-gray-100 flex items-center justify-center">
          <div className="text-center p-4">
            <div className="text-gray-400 text-4xl mb-2">🍽️</div>
            <span className="text-gray-500 text-sm">Image not available</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageWithPlaceholder;