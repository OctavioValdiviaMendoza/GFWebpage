import "../styles/gallery.css";

export default function PhotoSlide({ item }) {
  return (
    <div className="photo-slide">
      <div
        className={`media-container ${item.type === "collage" ? "collage" : ""}`}
      >
        {item.type === "image" ? (
          <div className="image-with-decoration">
            <img
              src={item.source}
              alt={item.description}
              className="slide-media"
              style={{ objectFit: item.objectFit || "cover" }}
            />
            {item.decoration && (
              <img
                src={`/${item.decoration.image}`}
                alt="decoration"
                className={`corner-decoration ${item.decoration.position}`}
              />
            )}
          </div>
        ) : item.type === "video" ? (
          <video controls className="slide-media" controlsList="nodownload">
            <source src={item.source} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : item.type === "collage" ? (
          <div className="image-with-decoration">
            <div
              className={`collage-grid collage-${item.images.length} ${item.collageLayout === "horizontal" ? "horizontal" : ""}`}
            >
              {item.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Collage image ${index + 1}`}
                  className="collage-image"
                  style={{ objectFit: item.objectFit || "cover" }}
                />
              ))}
            </div>
            {item.decoration && (
              <img
                src={`/${item.decoration.image}`}
                alt="decoration"
                className={`corner-decoration ${item.decoration.position}`}
              />
            )}
          </div>
        ) : null}
      </div>
      <div className="slide-info">
        <p className="slide-date">{item.date}</p>
        <p className="slide-description">{item.description}</p>
      </div>
    </div>
  );
}
