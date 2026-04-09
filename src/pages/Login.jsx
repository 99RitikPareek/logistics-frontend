import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("https://logistics-backend-production-2cca.up.railway.app/api/login", {
        email,
        password,
      });

      alert(res.data); // Login successful
      console.log(res.data);

      // optional: clear form
      setEmail("");
      setPassword("");

    } catch (err) {
      console.error(err);
      alert("Login failed ❌");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      {/* 🔥 IMPORTANT */}
      <button onClick={handleLogin}>Login</button>

      <p>
        Don't have an account?{" "}
        <Link to="/signup">Register here</Link>
      </p>
    </div>
  );
}

export default Login;