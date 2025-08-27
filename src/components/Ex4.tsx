import { useState } from "react";

export default function Ex4() {
  const [isVisible, setIsVisible] = useState(true);

  const toggleTitle = () => {
    setIsVisible(prev => !prev);
  };

  return (
    <div>
      <button onClick={toggleTitle}>
        {isVisible ? "Ẩn tiêu đề" : "Hiện tiêu đề"}
      </button>

      {isVisible && <h2>tiêu đề van ban</h2>}
    </div>
  );
}
