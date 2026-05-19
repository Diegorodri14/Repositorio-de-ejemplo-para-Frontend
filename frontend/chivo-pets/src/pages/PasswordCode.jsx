import { useNavigate } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import Button from "../components/Button";
import Input from "../components/Input";

function PasswordCode() {
  const navigate = useNavigate();

  return (
    <AuthLayout title="Codigo de verificacion" subtitle="Ingresa el codigo recibido para continuar.">
      <form
        className="vstack gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          navigate("/new-password");
        }}
      >
        <Input label="Codigo" placeholder="123456" />
        <Button type="submit" text="Siguiente" icon="bi-arrow-right" />
      </form>
    </AuthLayout>
  );
}

export default PasswordCode;
