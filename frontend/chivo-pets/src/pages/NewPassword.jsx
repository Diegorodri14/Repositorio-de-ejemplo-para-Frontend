import { useNavigate } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import Button from "../components/Button";
import Input from "../components/Input";

function NewPassword() {
  const navigate = useNavigate();

  return (
    <AuthLayout title="Nueva contrasena" subtitle="Actualiza tu acceso y regresa al inicio de sesion.">
      <form
        className="vstack gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          navigate("/");
        }}
      >
        <Input label="Nueva contrasena" type="password" />
        <Input label="Confirmar contrasena" type="password" />
        <Button type="submit" text="Guardar" icon="bi-check2-circle" />
      </form>
    </AuthLayout>
  );
}

export default NewPassword;
