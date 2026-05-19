import Input from "./Input";

const emptyTask = {
  title: "",
  description: "",
  subject: "",
  dueDate: "",
  status: "Activo",
  priority: "Media",
  fileName: "",
  fileType: "",
  fileSize: 0,
  fileData: "",
};

const priorityOptions = ["Baja", "Media", "Alta"];
const statusOptions = ["Activo", "Entregado", "Vencido"];

function TaskModal({ value = emptyTask, onChange, onFileChange, onClose, onSubmit, isEditing }) {
  return (
    <div className="modal-backdrop-custom">
      <div className="modal-panel">
        <header className="modal-header-custom">
          <div>
            <p className="eyebrow">Tareas</p>
            <h2>{isEditing ? "Editar tarea" : "Nueva tarea"}</h2>
          </div>
          <button className="btn-close" type="button" onClick={onClose} aria-label="Cerrar" />
        </header>

        <form className="row g-3" onSubmit={onSubmit}>
          <div className="col-md-6">
            <Input label="Titulo" name="title" value={value.title} onChange={onChange} />
          </div>
          <div className="col-md-6">
            <Input label="Materia" name="subject" value={value.subject} onChange={onChange} />
          </div>
          <div className="col-12">
            <Input label="Descripcion" as="textarea" name="description" value={value.description} onChange={onChange} />
          </div>
          <div className="col-md-4">
            <Input label="Fecha limite" type="date" name="dueDate" value={value.dueDate} onChange={onChange} />
          </div>
          <div className="col-md-4">
            <label className="form-label w-100">
              <span>Estado</span>
              <select className="form-select" name="status" value={value.status} onChange={onChange}>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="col-md-4">
            <label className="form-label w-100">
              <span>Prioridad</span>
              <select className="form-select" name="priority" value={value.priority} onChange={onChange}>
                {priorityOptions.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="col-12">
            <label className="form-label w-100">
              <span>Archivo de referencia</span>
              <input className="form-control" type="file" name="file" onChange={onFileChange} />
            </label>
            {value.fileName && (
              <div className="selected-file">
                <i className="bi bi-paperclip" />
                <span>{value.fileName}</span>
                {value.fileSize > 0 && <small>{Math.round(value.fileSize / 1024)} KB</small>}
              </div>
            )}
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

export { emptyTask };
export default TaskModal;
