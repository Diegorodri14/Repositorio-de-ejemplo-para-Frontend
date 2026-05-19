import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import hero from "../assets/hero.png";
import api from "../services/api";
import AppShell from "../components/AppShell";
import Card from "../components/Card";
import StatCard from "../components/StatCard";
import StudentModal, { emptyStudent } from "../components/StudentModal";
import TaskModal, { emptyTask } from "../components/TaskModal";

function getPriorityStyle(priority) {
  const normalizedPriority = priority?.trim().toLowerCase();

  switch (normalizedPriority) {
    case "baja":
      return { backgroundColor: "#16a34a", color: "#ffffff" };
    case "media":
      return { backgroundColor: "#f59e0b", color: "#ffffff" };
    case "alta":
      return { backgroundColor: "#dc3545", color: "#ffffff" };
    default:
      return { backgroundColor: "#6c757d", color: "#ffffff" };
  }
}

function cloneStudent(student = emptyStudent) {
  return { ...emptyStudent, ...student };
}

function cloneTask(task = emptyTask) {
  return { ...emptyTask, ...task };
}

function Dashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState("dashboard");
  const [students, setStudents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [studentForm, setStudentForm] = useState(emptyStudent);
  const [taskForm, setTaskForm] = useState(emptyTask);
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const user = useMemo(() => {
    const storedUser = localStorage.getItem("chivoUser");
    return storedUser ? JSON.parse(storedUser) : { name: "Daniel" };
  }, []);

  const loadData = async () => {
    const [studentsResponse, tasksResponse] = await Promise.all([
      api.get("/students"),
      api.get("/tasks"),
    ]);

    setStudents(studentsResponse.data);
    setTasks(tasksResponse.data);
  };

  useEffect(() => {
    loadData().catch(() => {});
  }, []);

  const logout = () => {
    localStorage.removeItem("chivoToken");
    localStorage.removeItem("chivoUser");
    navigate("/");
  };

  const handleStudentChange = (event) => {
    setStudentForm({ ...studentForm, [event.target.name]: event.target.value });
  };

  const handleTaskChange = (event) => {
    setTaskForm({ ...taskForm, [event.target.name]: event.target.value });
  };

  const handleTaskFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setTaskForm((currentTask) => ({
        ...currentTask,
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
        fileData: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const closeStudentModal = () => {
    setShowStudentModal(false);
    setEditingStudentId(null);
    setStudentForm(cloneStudent());
  };

  const closeTaskModal = () => {
    setShowTaskModal(false);
    setEditingTaskId(null);
    setTaskForm(cloneTask());
  };

  const openStudentModal = (student = emptyStudent) => {
    setStudentForm(cloneStudent(student));
    setEditingStudentId(student._id || null);
    setShowStudentModal(true);
  };

  const openTaskModal = (task = emptyTask) => {
    setTaskForm(cloneTask(task));
    setEditingTaskId(task._id || null);
    setShowTaskModal(true);
  };

  const saveStudent = async (event) => {
    event.preventDefault();

    try {
      if (editingStudentId) {
        await api.put(`/students/${editingStudentId}`, studentForm);
      } else {
        await api.post("/students", studentForm);
      }

      closeStudentModal();
      await loadData();
    } catch (error) {
      alert(error.response?.data?.message || "No se pudo guardar el estudiante");
    }
  };

  const saveTask = async (event) => {
    event.preventDefault();

    try {
      if (editingTaskId) {
        await api.put(`/tasks/${editingTaskId}`, taskForm);
      } else {
        await api.post("/tasks", taskForm);
      }

      closeTaskModal();
      await loadData();
    } catch (error) {
      alert(error.response?.data?.message || "No se pudo guardar la tarea");
    }
  };

  const deleteStudent = async (id) => {
    await api.delete(`/students/${id}`);
    loadData();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    loadData();
  };

  return (
    <AppShell activeView={activeView} onChangeView={setActiveView} onLogout={logout}>
      <header className="topbar">
        <div>
          <p className="eyebrow">Gestion academica</p>
          <h1>Bienvenido {user.name || "Daniel"}</h1>
        </div>
        <span className="badge rounded-pill text-bg-primary">Conectado al backend</span>
      </header>

      {activeView === "dashboard" && (
        <section className="dashboard-grid">
          <Card className="welcome-card">
            <div>
              <p className="eyebrow">Dashboard</p>
              <h2>Panel inspirado en la referencia</h2>
              <p>
                Administra estudiantes y tareas con formularios sencillos, tarjetas visuales y modales
                conectados a Express.
              </p>
            </div>
            <img src={hero} alt="Estudiantes trabajando" />
          </Card>

          <div className="stats-row">
            <StatCard icon="bi-lightning-charge-fill" value="Rapido" label="y eficaz" />
            <StatCard icon="bi-mortarboard-fill" value={students.length} label="estudiantes" />
            <StatCard icon="bi-clipboard2-check-fill" value={tasks.length} label="tareas activas" />
          </div>
        </section>
      )}

      {activeView === "students" && (
        <section>
          <div className="section-header">
            <div>
              <p className="eyebrow">Modulo</p>
              <h2>Estudiantes</h2>
            </div>
            <button className="btn btn-primary" type="button" onClick={() => openStudentModal()}>
              <i className="bi bi-plus-lg me-2" />
              Nuevo estudiante
            </button>
          </div>

          <div className="resource-grid">
            {students.map((student) => (
              <Card key={student._id} className="resource-card">
                <div className="resource-card-top">
                  <i className="bi bi-person-vcard-fill" />
                  <span className="badge text-bg-light">{student.year} {student.section}</span>
                </div>
                <h3>{student.names}</h3>
                <p>{student.lastNames}</p>
                <small>{student.email}</small>
                <small>Codigo: {student.studentCode}</small>
                <div className="card-actions">
                  <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => openStudentModal(student)}>
                    Editar
                  </button>
                  <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => deleteStudent(student._id)}>
                    Eliminar
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {activeView === "tasks" && (
        <section>
          <div className="section-header">
            <div>
              <p className="eyebrow">Modulo</p>
              <h2>Tareas</h2>
            </div>
            <button className="btn btn-primary" type="button" onClick={() => openTaskModal()}>
              <i className="bi bi-plus-lg me-2" />
              Nueva tarea
            </button>
          </div>

          <div className="resource-grid">
            {tasks.map((task) => (
              <Card key={task._id} className="resource-card task-card">
                <div className="resource-card-top">
                  <i className="bi bi-file-earmark-text-fill" />
                  <span className="badge task-priority-badge" style={getPriorityStyle(task.priority)}>
                    {task.priority}
                  </span>
                </div>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <small>{task.subject} | {task.dueDate}</small>
                <small>{task.fileName}</small>
                <div className="card-actions">
                  <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => openTaskModal(task)}>
                    Editar
                  </button>
                  <button className="btn btn-outline-danger btn-sm" type="button" onClick={() => deleteTask(task._id)}>
                    Eliminar
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {showStudentModal && (
        <StudentModal
          value={studentForm}
          onChange={handleStudentChange}
          onClose={closeStudentModal}
          onSubmit={saveStudent}
          isEditing={Boolean(editingStudentId)}
        />
      )}

      {showTaskModal && (
        <TaskModal
          value={taskForm}
          onChange={handleTaskChange}
          onFileChange={handleTaskFileChange}
          onClose={closeTaskModal}
          onSubmit={saveTask}
          isEditing={Boolean(editingTaskId)}
        />
      )}
    </AppShell>
  );
}

export default Dashboard;
