import React, { useState } from "react";

export default function Ex4() {
  const [data, setData] = useState({
    name: "",
    email: "",
  });
  const [error, setError] = useState({ name: "", email: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (value == "") {
      setError({ ...error, [name]: `${name} Khong duoc bo trong` });
    } else {
      setError({ ...error, [name]: "" });
    }
    // if (name === "email" && value.includes("@") && value.indexOf("@") != 0) {
    //   setError({ ...error, email: "" });
    // } else {
    //   setError({ ...error, email: "Email khong dung dinh dang" });
    // }
    setData({ ...data, [name]: value });
  };
  return (
    <div>
      <input type="text" name="name" onChange={handleChange} />
      <p style={{ color: "red" }}>{error.name}</p>
      <input type="text" name="email" onChange={handleChange} />
      <p style={{ color: "red" }}>{error.email}</p>
      <button>Save</button>
    </div>
  );
}
