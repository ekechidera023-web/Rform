import { useState } from "react";

function Forms() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div
      style={{
        background: "#f2f2f2",
        padding: "40px",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          padding: "20px",
          width: "300px",
          background: "white",
          borderRadius: "6px",
          boxShadow: "0 0 8px rgba(0,0,0,0.1)",
          margin: "100px auto",
        }}
      >
        <h2 style={{ textAlign: "center" }}>{isLogin ? "Login" : "Sign Up"}</h2>

        <form>
          {/* Name field only in Sign Up */}
          {!isLogin && (
            <input
              type="text"
              placeholder="Name"
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
          )}

          {/* Email & Password always */}
          <input
            type="email"
            placeholder="Email"
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />
          <input
            type="password"
            placeholder="Password"
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />

          <button
            style={{
              width: "100%",
              padding: "8px",
              background: isLogin ? "blue" : "green",
              color: "white",
              border: "none",
            }}
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "10px",
            cursor: "pointer",
            color: "blue",
          }}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Don't have an account? Sign Up"
            : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
}

export default Forms;
