import React, { useState } from "react";

export default function Ex8() {
  const [hobbies, setHobbies] = useState<string[]>([]);

  const options = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;

    if (checked) {
      setHobbies((prev) => [...prev, value]);
    } else {
      setHobbies((prev) => prev.filter((item) => item !== value));
    }
  };

  return (
    <div>
      <p>Sở thích: {JSON.stringify(hobbies)}</p>

      {options.map((opt, index) => (
        <div key={index}>
          <label>
            <input
              type="checkbox"
              value={opt}
              checked={hobbies.includes(opt)}
              onChange={handleChange}
            />
            {opt}
          </label>
        </div>
      ))}
    </div>
  );
}
