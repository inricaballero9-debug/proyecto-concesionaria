import { useState } from "react";
import axios from "axios";

export default function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:3001/login", {
        user,
        pass,
      });

      console.log("LOGIN RESPONSE:", res.data);

      if (res.data.ok === true) {
        onLogin();
      } else {
        alert("Usuario o contraseña incorrectos");
      }
    } catch (err) {
      console.log("ERROR LOGIN:", err);
      alert("Backend no responde");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>

      <input
        placeholder="Usuario"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="Contraseña"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Entrar
      </button>
    </div>
  );
}