import { useState } from "react";

export default function Ex1() {
  const [name, setName] = useState("Quang Anh");
  return (
    <div>
      <h1>Ho va ten {name}</h1>
    </div>
  );
}
