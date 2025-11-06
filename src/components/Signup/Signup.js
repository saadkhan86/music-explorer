import React, { useEffect, useState } from "react";
import style from "./Signup.module.css";
import { useNavigate } from "react-router-dom";
export default function Signup() {
  const navigate = useNavigate();
  const [info, setInfo] = useState({
    email: "",
    password: "",
    checkBox: false,
  });
  const [error, setError] = useState(null);
  const checkBoxNavigator = () => {
    setInfo({ ...info, checkBox: !info.checkBox });
  };
  const submitForm = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^\S{6,}$/;
    if (!info.email || !info.password) {
      setError("Please fill all the fields");
    } else if (!info.checkBox) {
      setError("Please check the terms of conditions");
    } else if (!emailRegex.test(info.email)) {
      setError("Please enter a valid email");
    } else if (!passwordRegex.test(info.password)) {
      setError("Please enter a 8 digit or longer password");
    } else {
      localStorage.setItem("user", JSON.stringify(info));
      setError(null);
      setTimeout(() => {
        navigate("/home");
      }, [1000]);
    }
  };
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <>
      <div className={style.formContainer}>
        <form onSubmit={submitForm}>
          {!error ? (
            <h3 className="text-success my-3">Signup</h3>
          ) : (
            <p className={`text-danger ${style.shake}`}>{error}</p>
          )}
          <div class="mb-3">
            <label for="exampleInputEmail1" class="form-label">
              Email address
            </label>
            <input
              required
              type="email"
              class="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
              onChange={(e) => {
                setInfo({ ...info, email: e.target.value });
              }}
            />
            <div
              id="emailHelp"
              class="form-text"
              style={{ color: "var(--bs-gray-300)" }}
            >
              We'll never share your email with anyone else.
            </div>
          </div>
          <div class="mb-3">
            <label for="exampleInputPassword1" class="form-label">
              Password
            </label>
            <input
              required
              type="password"
              class="form-control"
              id="exampleInputPassword1"
              onChange={(e) => {
                setInfo({ ...info, password: e.target.value });
              }}
            />
          </div>
          <div class="mb-3 form-check">
            <input
              required
              type="checkbox"
              class="form-check-input"
              id="exampleCheck1"
              onChange={checkBoxNavigator}
            />
            <label class="form-check-label" for="exampleCheck1">
              Agree with the terms of conditions
            </label>
          </div>
          <button type="submit" class="btn btn-primary">
            Signup
          </button>
        </form>
      </div>
    </>
  );
}
