import React, { useState } from "react";

export default function Ex7() {
  const [city, setCity] = useState("");

  const cities = ["Hà Nội", "Hà Nam", "Ninh Bình", "Thanh Hóa", "Nghệ An"];

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCity(e.target.value);
  };

  return (
    <div>
      <label htmlFor="city">Thành phố: </label>
      <p>Thành phố: {city || "-- Chưa chọn --"}</p>
      <select id="city" value={city} onChange={handleChange}>
        <option value="">-- Chọn thành phố --</option>
        {cities.map((c, index) => (
          <option key={index} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
