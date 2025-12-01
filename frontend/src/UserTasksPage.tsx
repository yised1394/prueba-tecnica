import React, { useState, useMemo, useEffect } from "react";
import "./UserTasksPage.css";

type Project = {
  id: number;
  name: string;
};

type Rate = {
  hourlyRate: string;
  currency: string;
};

type Task = {
  taskId: number;
  title: string;
  description?: string | null;
  startedAt: string;
  endedAt: string;
  project: Project;
  rate: Rate;
  calculatedValue: string;
};

type User = {
  id: number;
  name: string;
  email?: string;
};

type UserTasksPageProps = {
  apiBaseUrl?: string;
  defaultUserId?: number;
};

export const UserTasksPage: React.FC<UserTasksPageProps> = ({
  apiBaseUrl = "http://localhost:3000/api/v1",
  defaultUserId = 1,
}) => {
  // usuario seleccionado
  const [userId, setUserId] = useState<string>(
    defaultUserId ? String(defaultUserId) : ""
  );

  // paginación
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);

  // filtros de UI (cliente)
  const [projectFilter, setProjectFilter] = useState<string>("all");
  const [taskQuery, setTaskQuery] = useState<string>("");
  const [minRate, setMinRate] = useState<string>("");
  const [maxRate, setMaxRate] = useState<string>("");

  // datos
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // ---------- Cargar usuarios para el select ----------
  async function fetchUsers() {
    try {
      const params = new URLSearchParams();
      params.append("page", "1");
      params.append("limit", "100");
      params.append("sortBy", "name");
      params.append("sortDir", "ASC");

      let url = `${apiBaseUrl}/users?${params.toString()}`;

      const res = await fetch(url);
      if (!res.ok) {
        console.warn("No se pudieron cargar los usuarios");
        return;
      }

      const json = await res.json();

      let parsedUsers: User[] = [];

      if (Array.isArray(json)) {
        parsedUsers = json as User[];
      } else if (Array.isArray(json.data)) {
        parsedUsers = json.data as User[];
      } else if (Array.isArray(json.items)) {
        parsedUsers = json.items as User[];
      } else if (json.data && Array.isArray(json.data.items)) {
        parsedUsers = json.data.items as User[];
      } else {
        console.warn("Formato de respuesta de usuarios no reconocido:", json);
      }

      setUsers(parsedUsers);

      // si no hay userId todavía, inicializamos con el primero
      if (!userId && parsedUsers.length > 0) {
        setUserId(String(parsedUsers[0].id));
      }
    } catch (e) {
      console.error("Error al cargar usuarios", e);
    }
  }

  // ---------- Cargar proyectos para el select ----------
  async function fetchProjects() {
    try {
      const params = new URLSearchParams();
      params.append("page", "1");
      params.append("limit", "100");
      params.append("sortBy", "name");
      params.append("sortDir", "ASC");

      let url = `${apiBaseUrl}/projects?${params.toString()}`;

      const res = await fetch(url);
      if (!res.ok) {
        console.warn("No se pudieron cargar los proyectos");
        return;
      }

      const json = await res.json();

      let parsedProjects: Project[] = [];

      if (Array.isArray(json)) {
        parsedProjects = json as Project[];
      } else if (Array.isArray(json.data)) {
        parsedProjects = json.data as Project[];
      } else if (Array.isArray(json.items)) {
        parsedProjects = json.items as Project[];
      } else if (json.data && Array.isArray(json.data.items)) {
        parsedProjects = json.data.items as Project[];
      } else {
        console.warn("Formato de respuesta de proyectos no reconocido:", json);
      }

      setProjects(parsedProjects);
    } catch (e) {
      console.error("Error al cargar proyectos", e);
    }
  }

  // cargamos usuarios y proyectos al montar o si cambia apiBaseUrl
  useEffect(() => {
    fetchUsers();
    fetchProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiBaseUrl]);

  // ---------- llamada al backend para tareas (paginadas) ----------
  async function fetchTasks(targetPage: number) {
    if (!userId) {
      setError("Debes seleccionar un usuario antes de cargar tareas.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setTasks([]);

    try {
      const params = new URLSearchParams();
      params.append("page", String(targetPage));
      params.append("limit", String(limit));

      let url = `${apiBaseUrl}/users/${userId}/tasks`;
      const qs = params.toString();
      if (qs) url += `?${qs}`;

      const res = await fetch(url);
      if (!res.ok) {
        setError("Error al cargar tareas desde la API.");
        return;
      }

      const json = await res.json();

      let parsedTasks: Task[] = [];

      if (Array.isArray(json)) {
        parsedTasks = json as Task[];
      } else if (Array.isArray(json.data)) {
        parsedTasks = json.data as Task[];
      } else if (Array.isArray(json.items)) {
        parsedTasks = json.items as Task[];
      } else if (json.data && Array.isArray(json.data.items)) {
        parsedTasks = json.data.items as Task[];
      } else {
        console.warn("Formato de respuesta de tareas no reconocido:", json);
      }

      setTasks(parsedTasks);
      setPage(targetPage);
    } catch (e) {
      console.error(e);
      setError("Error de red o del servidor.");
    } finally {
      setIsLoading(false);
    }
  }

  // handler del botón principal → siempre carga página 1
  async function handleLoadTasks() {
    await fetchTasks(1);
  }

  // paginación siguiente/anterior
  async function handleNextPage() {
    const nextPage = page + 1;
    await fetchTasks(nextPage);
  }

  async function handlePrevPage() {
    if (page <= 1) return;
    const prevPage = page - 1;
    await fetchTasks(prevPage);
  }

  // opciones de proyecto para el select
  const projectOptions = useMemo(
    () =>
      projects.map((p) => ({
        id: p.id,
        name: p.name,
      })),
    [projects]
  );

  // aplicar filtros en el cliente
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // proyecto
      if (projectFilter !== "all" && task.project.id !== Number(projectFilter)) {
        return false;
      }

      // texto de tarea
      if (taskQuery.trim()) {
        const q = taskQuery.toLowerCase();
        const inTitle = task.title.toLowerCase().includes(q);
        const inDesc = (task.description ?? "").toLowerCase().includes(q);
        if (!inTitle && !inDesc) return false;
      }

      const rate = Number(task.rate.hourlyRate);

      // tarifa mínima
      if (minRate) {
        const min = Number(minRate);
        if (!Number.isNaN(min) && rate < min) return false;
      }

      // tarifa máxima
      if (maxRate) {
        const max = Number(maxRate);
        if (!Number.isNaN(max) && rate > max) return false;
      }

      return true;
    });
  }, [tasks, projectFilter, taskQuery, minRate, maxRate]);

  const hasTasks = filteredTasks.length > 0;

  const totalAmount = filteredTasks.reduce((acc, task) => {
    const value = Number(task.calculatedValue);
    return acc + (isNaN(value) ? 0 : value);
  }, 0);

  const mainCurrency = filteredTasks[0]?.rate.currency ?? "USD";

  return (
    <div className="utp-page">
      <header className="utp-header">
        <div>
          <h1 className="utp-title">Tareas por usuario</h1>
          <p className="utp-subtitle">
            Selecciona un usuario y filtra por proyecto, texto y tarifas.
          </p>
        </div>
      </header>

      {/* FILTROS */}
      <section className="utp-card utp-filters">
        <div className="utp-filters-row">
          {/* Usuario */}
          <div className="utp-field">
            <label htmlFor="userId" className="utp-label">
              Usuario
            </label>
            <select
              id="userId"
              className="utp-input"
              value={userId}
              onChange={(e) => {
                setUserId(e.target.value);
                setPage(1);
                setTasks([]);
              }}
            >
              <option value="">Selecciona un usuario</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name || `Usuario #${u.id}`}
                </option>
              ))}
            </select>
          </div>

          {/* Proyecto */}
          <div className="utp-field">
            <label htmlFor="projectFilter" className="utp-label">
              Proyecto
            </label>
            <select
              id="projectFilter"
              className="utp-input"
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
            >
              <option value="all">Todos</option>
              {projectOptions.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Buscar tarea */}
          <div className="utp-field">
            <label htmlFor="taskQuery" className="utp-label">
              Buscar tarea
            </label>
            <input
              id="taskQuery"
              type="text"
              value={taskQuery}
              onChange={(e) => setTaskQuery(e.target.value)}
              className="utp-input"
              placeholder="Título o descripción"
            />
          </div>

          {/* Límite por página */}
          <div className="utp-field utp-field-small">
            <label htmlFor="limit" className="utp-label">
              Por página
            </label>
            <select
              id="limit"
              className="utp-input"
              value={limit}
              onChange={(e) => {
                const newLimit = Number(e.target.value);
                setLimit(newLimit);
                fetchTasks(1);
              }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>

          {/* Botón cargar */}
          <div className="utp-actions">
            <button
              type="button"
              className="utp-button-primary"
              onClick={handleLoadTasks}
              disabled={isLoading || !userId}
            >
              {isLoading ? "Cargando..." : "Cargar tareas"}
            </button>
          </div>
        </div>

        {/* Filtros de tarifas */}
        <div className="utp-filters-row utp-filters-row-secondary">
          <div className="utp-field">
            <label htmlFor="minRate" className="utp-label">
              Tarifa mínima
            </label>
            <input
              id="minRate"
              type="number"
              min={0}
              value={minRate}
              onChange={(e) => setMinRate(e.target.value)}
              className="utp-input"
              placeholder="Ej: 20"
            />
          </div>

          <div className="utp-field">
            <label htmlFor="maxRate" className="utp-label">
              Tarifa máxima
            </label>
            <input
              id="maxRate"
              type="number"
              min={0}
              value={maxRate}
              onChange={(e) => setMaxRate(e.target.value)}
              className="utp-input"
              placeholder="Ej: 80"
            />
          </div>
        </div>

        {/* Estado general */}
        <div className="utp-status-row">
          {error && <span className="utp-status utp-status-error">{error}</span>}
          {!error && !isLoading && !hasTasks && (
            <span className="utp-status">
              Selecciona un usuario, pulsa <strong>Cargar tareas</strong> y ajusta los filtros.
            </span>
          )}
          {!error && !isLoading && hasTasks && (
            <span className="utp-status">
              Usuario <strong>{userId}</strong> · Página <strong>{page}</strong> ·{" "}
              {filteredTasks.length} tareas después de filtros.
            </span>
          )}
        </div>
      </section>

      {/* RESUMEN */}
      {hasTasks && (
        <section className="utp-summary-row">
          <div className="utp-card utp-kpi">
            <span className="utp-kpi-label">Tareas (filtro aplicado)</span>
            <span className="utp-kpi-value">{filteredTasks.length}</span>
          </div>
          <div className="utp-card utp-kpi">
            <span className="utp-kpi-label">Total facturado</span>
            <span className="utp-kpi-value">
              {totalAmount.toFixed(2)} {mainCurrency}
            </span>
          </div>
        </section>
      )}

      {/* TABLA + PAGINACIÓN */}
      <section className="utp-card utp-table-wrapper">
        {isLoading && (
          <div className="utp-skeleton-list">
            <div className="utp-skeleton-row" />
            <div className="utp-skeleton-row" />
            <div className="utp-skeleton-row" />
          </div>
        )}

        {!isLoading && hasTasks && (
          <>
            <table className="utp-table">
              <thead>
                <tr>
                  <th>Tarea</th>
                  <th>Proyecto</th>
                  <th>Inicio</th>
                  <th>Fin</th>
                  <th>Tarifa</th>
                  <th>Valor</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.map((task) => {
                  const start = new Date(task.startedAt);
                  const end = new Date(task.endedAt);

                  return (
                    <tr key={task.taskId}>
                      <td>
                        <div className="utp-task-title">{task.title}</div>
                        {task.description && (
                          <div className="utp-task-description">
                            {task.description}
                          </div>
                        )}
                      </td>
                      <td>
                        <span className="utp-pill">{task.project.name}</span>
                      </td>
                      <td>{start.toLocaleString()}</td>
                      <td>{end.toLocaleString()}</td>
                      <td>
                        {task.rate.hourlyRate} {task.rate.currency}
                      </td>
                      <td>
                        <span className="utp-amount">
                          {task.calculatedValue} {task.rate.currency}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="utp-pagination">
              <button
                type="button"
                className="utp-pagination-button"
                onClick={handlePrevPage}
                disabled={isLoading || page <= 1}
              >
                ← Anterior
              </button>
              <span className="utp-pagination-info">Página {page}</span>
              <button
                type="button"
                className="utp-pagination-button"
                onClick={handleNextPage}
                disabled={isLoading || tasks.length === 0}
              >
                Siguiente →
              </button>
            </div>
          </>
        )}

        {!isLoading && !hasTasks && !error && (
          <div className="utp-empty-state">
            <h2>Sin resultados para los filtros</h2>
            <p>
              Ajusta los filtros de usuario, proyecto, tarea o tarifas, o cambia de
              página para ver más datos.
            </p>
          </div>
        )}

        {!isLoading && error && (
          <div className="utp-empty-state">
            <h2>Ocurrió un problema</h2>
            <p>{error}</p>
          </div>
        )}
      </section>
    </div>
  );
};
