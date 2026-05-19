import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";
import AuthLayout from "../components/AuthLayout";
import Button from "../components/Button";
import Input from "../components/Input";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "daniel@ricaldone.edu.sv",
    password: "123456",
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", form);
      localStorage.setItem("chivoToken", response.data.token);
      localStorage.setItem("chivoUser", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "No se pudo iniciar sesion");
    }
  };

  return (
    <AuthLayout title="Iniciar Sesion" subtitle="Accede al panel academico con estudiantes y tareas.">
      <form onSubmit={handleLogin} className="vstack gap-3">
        {error && <div className="alert alert-danger py-2">{error}</div>}

        <Input label="Correo" type="email" name="email" value={form.email} onChange={handleChange} />
        <Input label="Contrasena" type="password" name="password" value={form.password} onChange={handleChange} />

        <Button type="submit" text="Iniciar sesion" icon="bi-box-arrow-in-right" />

        <div className="auth-links">
          <Link to="/recovery">Olvide mi contrasena</Link>
          <Link to="/register">Registrarse</Link>
        </div>
      </form>
    </AuthLayout>
  );
}

export default Login;
