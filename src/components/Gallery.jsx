import { useState } from "react";

function Gallery() {

  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24",
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814",
    "https://images.unsplash.com/photo-1445116572660-236099ec97a0",
    "https://images.unsplash.com/photo-1453614512568-c4024d13c247"
  ];

  return (
    <section id="gallery" className="gallery-section">

      <h2>Our Cafe Gallery</h2>

      <div className="gallery-grid">

        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Cafe ${index}`}
            data-aos="zoom-in"
            onClick={() => setSelectedImage(image)}
          />
        ))}

      </div>

      {selectedImage && (
        <div
          className="image-modal"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Selected"
            className="modal-image"
          />
        </div>
      )}

    </section>
  );
}

export default Gallery;