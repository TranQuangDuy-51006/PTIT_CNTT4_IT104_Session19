import React, { useEffect, useState } from "react";

export default function Ex6() {
  const [key, setKey] = useState("");
  useEffect(() => {
    const getKey = (e: KeyboardEvent) => {
      setKey(e.key);
    };
    window.addEventListener("keydown", getKey);
    return () => {
      window.removeEventListener("keydown", getKey);
    };
  }, []);
  return <div>{key}</div>;
}
