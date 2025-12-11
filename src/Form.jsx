import { useState } from "react";

function Form() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        justifyContent: "center",
        alignItems: "center",
        background: "#f2f2f2"
      }}
    >
      <div
        style={{
          padding: "20px",
          width: "300px",
          background: "white",
          borderRadius: "6px",
          boxShadow: "0 0 8px rgba(0,0,0,0.1)"
        }}
      >
        {isLogin ? (
          <div>
            <h2 style={{ textAlign: "center" }}>Login</h2>

            <form>
              <input
                type="email"
                placeholder="Email"
                style={{ width: "90%", padding: "8px", marginBottom: "10px" }}
              />
              <input
                type="password"
                placeholder="Password"
                style={{ width: "90%", padding: "8px", marginBottom: "10px" }}
              />
              <button
                style={{
                  width: "90%",
                  padding: "8px",
                  background: "blue",
                  color: "white",
                  border: "none"
                }}
              >
                Login
              </button>
            </form>

            <p
              style={{ textAlign: "center", marginTop: "10px", cursor: "pointer" }}
              onClick={() => setIsLogin(false)}
            >
              Don't have an account? <span style={{color :"red"}}>Sign up</span>
            </p>
          </div>
        ) : (
          <div>
            <h2 style={{ textAlign: "center" }}>Sign Up</h2>

            <form>
              <input
                type="text"
                placeholder="Name"
                style={{ width: "90%", padding: "8px", marginBottom: "10px" }}
              />
              <input
                type="email"
                placeholder="Email"
                style={{ width: "90%", padding: "8px", marginBottom: "10px" }}
              />
              <input
                type="password"
                placeholder="Password"
                style={{ width: "90%", padding: "8px", marginBottom: "10px" }}
              />
              <button
                style={{
                  width: "90%",
                  padding: "8px",
                  background: "green",
                  color: "white",
                  border: "none"
                }}
              >
                Sign Up
              </button>
            </form>

            <p
              style={{ textAlign: "center", marginTop: "10px", cursor: "pointer" }}
              onClick={() => setIsLogin(true)}
            >
              Already have an account? <span style={{color :"red"}}>login</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Form;
