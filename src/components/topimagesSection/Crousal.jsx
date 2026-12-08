import { useEffect } from "react";
import "./Crousal.css";

const Crousal = () => {
  useEffect(() => {
    const images = document.querySelectorAll(".wimages > div");
    let currentIndex = 0;

    const changeImage = () => {
      images.forEach((image, index) => {
        if (index === currentIndex) {
          image.classList.add("active");
        } else {
          image.classList.remove("active");
        }
      });

      currentIndex = (currentIndex + 1) % images.length;
    };

    const interval = setInterval(changeImage, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="work" id="work">
      <div className="wimages">
        <div className="wimage1" />
        <div className="wimage2" />
        <div className="wimage3" />
      </div>
    </div>
  );
};

export default Crousal;
