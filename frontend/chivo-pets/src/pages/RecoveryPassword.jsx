import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import Button from "../components/Button";
import Input from "../components/Input";

function RecoveryPassword() {
  const navigate = useNavigate();

  return (
    <AuthLayout title="Olvide mi contrasena" subtitle="Pantalla visual de recuperacion basada en la referencia.">
      <form
        className="vstack gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          navigate("/password-code");
        }}
      >
        <Input label="Correo" type="email" placeholder="correo@ricaldone.edu.sv" />
        <Button type="submit" text="Siguiente" icon="bi-arrow-right" />
        <Link to="/">Volver al inicio</Link>
      </form>
    </AuthLayout>
  );
}

export default RecoveryPassword;
