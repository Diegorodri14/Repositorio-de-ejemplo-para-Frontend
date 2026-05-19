import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";
import AuthLayout from "../components/AuthLayout";
import Button from "../components/Button";
import Input from "../components/Input";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/register", form);
      localStorage.setItem("chivoToken", response.data.token);
      localStorage.setItem("chivoUser", JSON.stringify(response.data.user));
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "No se pudo registrar");
    }
  };

  return (
    <AuthLayout title="Registrarse" subtitle="Crea una cuenta simple para administrar la informacion escolar.">
      <form onSubmit={handleRegister} className="vstack gap-3">
        {error && <div className="alert alert-danger py-2">{error}</div>}

        <Input label="Nombre" name="name" value={form.name} onChange={handleChange} />
        <Input label="Correo" type="email" name="email" value={form.email} onChange={handleChange} />
        <Input label="Contrasena" type="password" name="password" value={form.password} onChange={handleChange} />

        <Button type="submit" text="Registrarse" icon="bi-person-plus-fill" />
        <Link to="/">Ya tengo una cuenta</Link>
      </form>
    </AuthLayout>
  );
}

export default Register;
