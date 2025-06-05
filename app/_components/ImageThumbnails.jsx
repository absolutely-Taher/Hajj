"use client";

import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useEffect, useState } from "react";

function ImageThumbnails({
  images,
  onDeleteOld,
  onClick = () => {},
  onDeleteNew,
}) {
  const [previews, setPreviews] = useState([]);

  const oldImages = [];
  const newImages = [];
  images.forEach((img) => {
    if (img?.public_id) oldImages.push(img);
    else newImages.push(img);
  });
  // console.log(oldImages, newImages);

  useEffect(() => {
    // Convert File objects to data URLs
    const getPreviews = async () => {
      const urls = await Promise.all(
        images.map((img) => {
          if (img.secure_url) return img.secure_url;
          if (typeof img === "string") return img;

          // File object
          return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.readAsDataURL(img);
          });
        })
      );
      setPreviews(urls);
    };
    getPreviews();
  }, [images]);

  return (
    <div className="flex items-center flex-wrap gap-2 overflow-x-auto pb-2 mt-2">
      {previews.map((src, index) => {
        const isOld = index < oldImages.length;
        return (
          (!src.includes("cloudinary") && newImages[0]?.size === 0) || (
            <figure
              key={index}
              className="relative h-16 w-16 cursor-pointer rounded-md overflow-hidden flex-shrink-0 border-1 transition-all hover:border-gray-300"
              onClick={onClick}
            >
              <Image
                src={src}
                alt={`Thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />

              {isOld && onDeleteOld && (
                <button
                  type="button"
                  onClick={() => onDeleteOld(index)}
                  className="absolute top-1 right-1 text-sm w-5 h-5 rounded-full flex justify-center items-center cursor-pointer hover:bg-red-400/80"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              )}

              {!isOld && onDeleteNew && (
                <button
                  type="button"
                  onClick={() => onDeleteNew(index - oldImages.length)}
                  className="absolute top-1 right-1 text-sm w-5 h-5 rounded-full flex justify-center items-center cursor-pointer hover:bg-red-400/80"
                >
                  <FontAwesomeIcon icon={faXmark} />
                </button>
              )}
            </figure>
          )
        );
      })}
    </div>
  );
}

export default ImageThumbnails;
