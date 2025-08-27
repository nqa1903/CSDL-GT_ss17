import { useState } from "react";

export default function Ex5() {
  const [value, setValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <div>
      <h2>Nhập dữ liệu</h2>
      <input
        type="text"
        placeholder="Nhập vào đây..."
        value={value}
        onChange={handleChange}
      />

      <p>{value}</p>
    </div>
  );
}
