import { useState } from "react";

export default function Ex3() {
  const [color, setColor] = useState("black");

  const handleChangeColor = () => {
    setColor(prev => (prev === "black" ? "red" : "black"));
  };

  return (
    <div>
      <h2 style={{ color: color }}>tieu de van ban</h2>

      <button onClick={handleChangeColor}>Đổi màu chữ</button>
    </div>
  );
}
