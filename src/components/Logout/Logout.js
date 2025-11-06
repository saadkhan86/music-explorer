import React, { useEffect, useState } from "react";
import style from "./Logout.module.css";
import { useNavigate } from "react-router-dom";
function Logout() {
  const [error, setError] = useState("");
  const [info, setInfo] = useState({ email: "", password: "" });
  const [exist, setExist] = useState([]);
  const [isExist, setisExist] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const user = localStorage.getItem("user");
    const storedser = JSON.parse(user);
    setExist(storedser);
    setisExist(!!storedser);
  }, []);
  const submitForm = (e) => {
    e.preventDefault();
    try {
      if (!info.email || !info.password) {
        setError("Please fill all the fields");
      } else if (
        info.email === exist.email &&
        info.password === exist.password
      ) {
        localStorage.removeItem("user");
        setTimeout(()=>{
          navigate("/");
        },1000)
      } else {
        setError("Wrong email or password");
      }
    } catch (e) {
      setError("user not exist");
    }
  };
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [error]);
  return (
    <div>
      {isExist ? (
        <div className={style.formContainer}>
          <form onSubmit={submitForm}>
            {!error ? (
              <h3 className="text-danger my-3">Logout</h3>
            ):(
              <p className={`text-danger ${style.shake}`}>{error}</p>
            )}
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Email address
              </label>
              <input
                required
                type="email"
                className="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                onChange={(e) => {
                  setInfo({ ...info, email: e.target.value });
                }}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Password
              </label>
              <input
                required
                type="password"
                className="form-control"
                id="exampleInputPassword1"
                onChange={(e) => {
                  setInfo({ ...info, password: e.target.value });
                }}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Logout
            </button>
          </form>
        </div>
      ) : (
        navigate("/signup")
      )}
    </div>
  );
}

export default Logout;
