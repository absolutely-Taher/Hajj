"use client";

import { faArrowLeft, faPercent } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function ImageSlider({ images, discount = 0, name }) {
  // Image slider state
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Function to cycle through the images with fade effect
  const showNextImage = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const showPrevImage = useCallback(() => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) =>
          prev === 0 ? images.length - 1 : prev - 1
        );
        setIsTransitioning(false);
      }, 300);
    }
  }, [images.length, isTransitioning, setIsTransitioning]);

  // Auto cycle through images
  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(showNextImage, 5000);
      return () => clearInterval(interval);
    }
  }, [images.length, showNextImage]);

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mmb-6">
      <div className="relative overflow-hidden rounded-lg aspect-video mb-4">
        {images.map((image, index) => (
          <figure
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentImageIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={image}
              alt={`${name} - صورة ${index + 1}`}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </figure>
        ))}

        {images.length > 1 && (
          <>
            <button
              className="absolute cursor-pointer left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md"
              onClick={showPrevImage}
              aria-label="الصورة السابقة"
            >
              <FontAwesomeIcon
                icon={faArrowLeft}
                className="text-secondary-800"
              />
            </button>

            <button
              className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md"
              onClick={showNextImage}
              aria-label="الصورة التالية"
            >
              <FontAwesomeIcon
                icon={faArrowLeft}
                className="text-secondary-800 rotate-180"
              />
            </button>

            {/* Image Indicators */}
            <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  className={`w-2.5 h-2.5 cursor-pointer rounded-full transition-all ${
                    index === currentImageIndex
                      ? "bg-primary-500 w-4"
                      : "bg-white/70 hover:bg-white"
                  }`}
                  onClick={() => {
                    setIsTransitioning(true);
                    setTimeout(() => {
                      setCurrentImageIndex(index);
                      setIsTransitioning(false);
                    }, 300);
                  }}
                  aria-label={`عرض الصورة ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}

        {/* Discount Tag */}
        {discount > 0 && (
          <div className="absolute top-4 right-4 z-20 bg-red-500 text-white py-1 px-3 rounded-full font-bold text-sm flex items-center gap-1">
            <FontAwesomeIcon icon={faPercent} className="text-xs" />
            <span>خصم {discount}%</span>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={index}
              className={`relative h-16 w-16 cursor-pointer rounded-md overflow-hidden flex-shrink-0 border-2 transition-all ${
                index === currentImageIndex
                  ? "border-primary-500"
                  : "border-transparent hover:border-gray-300"
              }`}
              onClick={() => {
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentImageIndex(index);
                  setIsTransitioning(false);
                }, 300);
              }}
            >
              <Image
                src={image}
                alt={`${name} thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
