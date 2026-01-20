import { useState } from "react";
import "./ImageColumnGallery.scss";

import { contentData } from "./Data";
import ScrollToTop from "./ScrollToTop";

const ImageColumnGallery = ({ type }) => {
  const [activeImage, setActiveImage] = useState(null);
   const data = contentData[type];

  return (
    <>
      <div className="image-column-gallery" >
        {data.items.map((item, index) => (
          <div
            className="image-card"
            key={index}
            onClick={() => setActiveImage(item)}
          >
            <img src={item.img} alt={item.name} />
            <div className="info">
              <h4>{item.name}</h4>
              <p>FROM :R{item.price}</p>
            </div>
          </div>
        ))}
      </div>
{activeImage && (
  <div className="image-modal">
    <div className="image-modal-content">
      <button className="close-btn" onClick={() => setActiveImage(null)}>
        ✕
        <ScrollToTop/>
      </button>

      <img src={activeImage.img} alt={activeImage.name} />

      <div className="modal-info">
        <h2>{activeImage.name}</h2>
       
      </div>
    </div>
  </div>
)}
    </>
  );
};

export default ImageColumnGallery;
