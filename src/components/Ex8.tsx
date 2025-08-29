import React, { useReducer, useState } from "react";

type State = {
  loading: boolean;
  success: boolean;
  error: string | null;
};

type Action =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS" }
  | { type: "LOGIN_FAILURE"; payload: string };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "LOGIN_START":
      return { loading: true, success: false, error: null };
    case "LOGIN_SUCCESS":
      return { loading: false, success: true, error: null };
    case "LOGIN_FAILURE":
      return { loading: false, success: false, error: action.payload };
    default:
      return state;
  }
};

export default function Ex8() {
  const [state, dispatch] = useReducer(reducer, {
    loading: false,
    success: false,
    error: null,
  });

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "LOGIN_START" });

    setTimeout(() => {
      if (formData.username === "admin" && formData.password === "123") {
        dispatch({ type: "LOGIN_SUCCESS" });
      } else {
        dispatch({
          type: "LOGIN_FAILURE",
          payload: "Sai tài khoản hoặc mật khẩu!!!!!!!!!!!!!!",
        });
      }
    }, 2000);
  };

  return (
    <div>
      <h2>Đăng nhập</h2>
      <p>tk: admin, mk: 123</p>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div>
          <button type="submit" disabled={state.loading}>
            {state.loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </div>
      </form>

      {state.success && (
        <p style={{ color: "green" }}>Đăng nhập thành công!!!!!!!!!!!</p>
      )}
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
    </div>
  );
}
