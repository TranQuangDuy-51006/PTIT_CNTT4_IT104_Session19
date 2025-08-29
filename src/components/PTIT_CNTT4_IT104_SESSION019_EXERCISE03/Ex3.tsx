import React, { useRef, useState } from "react";

export default function Ex3() {
  const [input, setInput] = useState("");
  const count = useRef(0);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    count.current++;
  };
  return (
    <div>
      <input type="text" onChange={handleChange} />
      <p>{count.current}</p>
    </div>
  );
}
