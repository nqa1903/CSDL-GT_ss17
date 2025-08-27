import React, { useState } from "react";

export default function Ex6() {
  const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  return (
    <div>
      <h2>Đếm ký tự</h2>
      <textarea
        rows={4}
        cols={40}
        placeholder="Nhập văn bản vào đây..."
        value={text}
        onChange={handleChange}
      />
      <p>Số ký tự: {text.length}</p>
    </div>
  );
}
