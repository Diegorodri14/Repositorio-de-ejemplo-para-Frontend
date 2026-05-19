import Input from "./Input";

const emptyStudent = {
  names: "",
  lastNames: "",
  email: "",
  year: "1",
  section: "A",
  studentCode: "",
};

const yearOptions = ["1", "2", "3"];
const sectionOptions = ["A", "B", "C", "D"];

function StudentModal({ value = emptyStudent, onChange, onClose, onSubmit, isEditing }) {
  return (
    <div className="modal-backdrop-custom">
      <div className="modal-panel">
        <header className="modal-header-custom">
          <div>
            <p className="eyebrow">Estudiantes</p>
            <h2>{isEditing ? "Editar estudiante" : "Nuevo estudiante"}</h2>
          </div>
          <button className="btn-close" type="button" onClick={onClose} aria-label="Cerrar" />
        </header>

        <form className="row g-3" onSubmit={onSubmit}>
          <div className="col-md-6">
            <Input label="Nombres" name="names" value={value.names} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <Input label="Apellidos" name="lastNames" value={value.lastNames} onChange={onChange} />
          </div>
          <div className="col-12">
            <Input label="Correo" type="email" name="email" value={value.email} onChange={onChange} />
          </div>
          <div className="col-md-4">
            <label className="form-label w-100">
              <span>Ano</span>
              <select className="form-select" name="year" value={value.year} onChange={onChange}>
                {yearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="col-md-4">
            <label className="form-label w-100">
              <span>Seccion</span>
              <select className="form-select" name="section" value={value.section} onChange={onChange}>
                {sectionOptions.map((section) => (
                  <option key={section} value={section}>
                    {section}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="col-md-4">
            <Input label="Codigo estudiantil" name="studentCode" value={value.studentCode} onChange={onChange} />
          </div>

          <div className="modal-actions">
            <button className="btn btn-danger" type="button" onClick={onClose}>
              Cancelar
            </button>
            <button className="btn btn-success" type="submit">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export { emptyStudent };
export default StudentModal;
