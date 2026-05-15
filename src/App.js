import React, { useState } from "react";
import axios from "axios";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [payslips, setPayslips] = useState([]);

  const login = async () => {

    if (username === "237702" && password === "12345678") {

      setLoggedIn(true);

      try {

        const res = await axios.get(
          `http://127.0.0.1:5000/payslips/${username}`
        );

        setPayslips(res.data);

      } catch (error) {
        alert("Cannot fetch payslips");
      }

    } else {
      alert("Invalid Username or Password");
    }
  };

  if (loggedIn) {
    return (
      <div style={{ padding: "50px" }}>
        <h2>Payslips</h2>

        {payslips.map((file, index) => (
          <div key={index} style={{ marginTop: "20px" }}>
            <a
              href={`http://127.0.0.1:5000/download/${file}`}
              target="_blank"
              rel="noreferrer"
            >
              {file}
            </a>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f2f2f2",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          width: "350px",
          boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Employee Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
          }}
        />

        <button
          onClick={login}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "20px",
            background: "blue",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default App;