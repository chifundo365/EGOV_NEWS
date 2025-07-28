import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when user scrolls down 300px
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return isVisible ? (
    <a
      href="#"
      className="btn btn-primary btn-square position-fixed"
      style={{
        right: "20px",
        bottom: "20px",
        zIndex: 1000,
        opacity: 1,
        transition: "opacity 0.3s",
      }}
      onClick={handleBackToTop}
    >
      <FaArrowUp />
    </a>
  ) : null;
}
