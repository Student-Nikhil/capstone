import { useState } from "react";

const ProductImageGallery = ({ product }) => {
  // Fake gallery using the same image
  // Later you can replace these with multiple images from your API
  const images = [
    product.image,
    product.image,
    product.image,
    product.image,
  ];

  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="flex flex-col-reverse gap-6 lg:flex-row">

      {/* Thumbnails */}

      <div className="flex gap-4 lg:flex-col">

        {images.map((image, index) => (

          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={`overflow-hidden rounded-2xl border-2 p-2 transition ${
              selectedImage === image
                ? "border-blue-600"
                : "border-slate-200 hover:border-blue-300"
            }`}
          >
            <img
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className="h-20 w-20 object-contain"
            />
          </button>

        ))}

      </div>

      {/* Main Image */}

      <div
        className="group flex-1 overflow-hidden rounded-3xl bg-white p-8 shadow-sm"
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
      >
        <img
          src={selectedImage}
          alt={product.title}
          className={`mx-auto h-[450px] object-contain transition duration-300 ${
            zoomed ? "scale-125" : "scale-100"
          }`}
        />
      </div>

    </div>
  );
};

export default ProductImageGallery;