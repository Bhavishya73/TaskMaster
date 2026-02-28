import React, { useState, useEffect } from 'react';
import axios from 'axios';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne+Mono&family=Syne:wght@400;600;800&display=swap');

  :root {
    --bg:        #0c0c0e;
    --surface:   #141416;
    --surface2:  #1c1c20;
    --border:    #2a2a2e;
    --accent:    #e8ff47;
    --text:      #f0f0f0;
    --muted:     #5a5a64;
    --danger:    #ff4f4f;
    --success:   #47ffa0;
    --mono:      'Syne Mono', monospace;
    --sans:      'Syne', sans-serif;
  }

  .tl-root {
    font-family: var(--sans);
    color: var(--text);
  }

  /* ── Section label ── */
  .tl-label {
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
  }
  .tl-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  /* ── Add card ── */
  .tl-add-card {
    background: var(--surface);
    border: 1px solid var(--border);
    padding: 24px;
    margin-bottom: 40px;
    position: relative;
    transition: border-color 0.2s;
  }
  .tl-add-card:focus-within { border-color: var(--accent); }
  .tl-add-card-corner {
    position: absolute;
    top: -1px; right: -1px;
    width: 20px; height: 20px;
    border-top: 2px solid var(--accent);
    border-right: 2px solid var(--accent);
  }
  .tl-add-fields {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 12px;
    margin-bottom: 16px;
  }

  /* ── Inputs ── */
  .tl-input {
    background: var(--bg);
    border: 1px solid var(--border);
    color: var(--text);
    padding: 10px 14px;
    font-family: var(--sans);
    font-size: 14px;
    outline: none;
    width: 100%;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .tl-input::placeholder { color: var(--muted); }
  .tl-input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 2px rgba(232,255,71,0.08);
  }

  /* ── Buttons ── */
  .tl-btn {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 10px 18px;
    border: none;
    cursor: pointer;
    font-family: var(--mono);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    transition: all 0.15s ease;
    outline: none;
    white-space: nowrap;
  }
  .tl-btn-primary { background: var(--accent); color: #000; }
  .tl-btn-primary:hover:not(:disabled) {
    background: #fff;
    box-shadow: 0 4px 16px rgba(232,255,71,0.2);
    transform: translateY(-1px);
  }
  .tl-btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }
  .tl-btn-ghost {
    background: transparent;
    color: var(--muted);
    border: 1px solid var(--border);
  }
  .tl-btn-ghost:hover { color: var(--text); border-color: var(--muted); }
  .tl-btn-danger {
    background: transparent;
    color: var(--muted);
    border: 1px solid transparent;
  }
  .tl-btn-danger:hover {
    color: var(--danger);
    border-color: var(--danger);
    box-shadow: 0 0 8px rgba(255,79,79,0.12);
  }
  .tl-btn-save {
    background: transparent;
    color: var(--success);
    border: 1px solid var(--success);
  }
  .tl-btn-save:hover { background: rgba(71,255,160,0.08); }

  /* ── Stats ── */
  .tl-stats {
    display: flex;
    gap: 0;
    margin-bottom: 28px;
    border: 1px solid var(--border);
    background: var(--surface);
    overflow: hidden;
  }
  .tl-stat {
    flex: 1;
    padding: 16px 20px;
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .tl-stat:last-child { border-right: none; }
  .tl-stat-val {
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 1;
  }
  .tl-stat-val.c-accent  { color: var(--accent); }
  .tl-stat-val.c-success { color: var(--success); }
  .tl-stat-val.c-warn    { color: #ff9f47; }
  .tl-stat-label {
    font-family: var(--mono);
    font-size: 9px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* ── Progress ── */
  .tl-progress-wrap {
    height: 2px;
    background: var(--border);
    margin-bottom: 32px;
    overflow: hidden;
  }
  .tl-progress-fill {
    height: 100%;
    background: var(--accent);
    transition: width 0.5s ease;
    position: relative;
  }
  .tl-progress-fill::after {
    content: '';
    position: absolute;
    right: -1px; top: -3px;
    width: 8px; height: 8px;
    background: var(--accent);
    border-radius: 50%;
    box-shadow: 0 0 10px var(--accent);
  }

  /* ── Filters ── */
  .tl-filters {
    display: flex;
    gap: 4px;
    margin-bottom: 16px;
  }
  .tl-filter {
    background: transparent;
    border: 1px solid transparent;
    color: var(--muted);
    padding: 5px 14px;
    font-family: var(--mono);
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.15s;
  }
  .tl-filter:hover { color: var(--text); }
  .tl-filter.active {
    border-color: var(--accent);
    color: var(--accent);
    background: rgba(232,255,71,0.05);
  }

  /* ── Task card ── */
  .tl-list { display: flex; flex-direction: column; gap: 2px; }

  .tl-task {
    background: var(--surface);
    border: 1px solid var(--border);
    border-left: 3px solid transparent;
    padding: 16px 18px;
    display: grid;
    grid-template-columns: 22px 1fr auto;
    align-items: center;
    gap: 14px;
    position: relative;
    transition: border-color 0.2s, transform 0.15s;
    animation: fadeUp 0.2s ease both;
  }
  .tl-task:hover {
    border-left-color: var(--accent);
    transform: translateX(2px);
  }
  .tl-task.done {
    opacity: 0.55;
    border-left-color: var(--success);
  }
  .tl-task.editing {
    border-color: var(--accent);
    border-left-color: var(--accent);
    background: var(--surface2);
    transform: none;
  }
  .tl-task-id {
    position: absolute;
    top: 7px; right: 10px;
    font-family: var(--mono);
    font-size: 9px;
    color: var(--border);
    letter-spacing: 0.1em;
    pointer-events: none;
  }

  /* ── Custom checkbox ── */
  .cb-wrap {
    position: relative;
    width: 20px; height: 20px;
    flex-shrink: 0;
    cursor: pointer;
  }
  .cb-wrap input {
    opacity: 0;
    position: absolute; inset: 0;
    cursor: pointer;
    margin: 0;
    z-index: 1;
  }
  .cb-box {
    width: 20px; height: 20px;
    border: 1px solid var(--border);
    background: var(--bg);
    display: grid;
    place-items: center;
    pointer-events: none;
    transition: all 0.15s;
  }
  .cb-wrap input:checked ~ .cb-box {
    background: var(--success);
    border-color: var(--success);
  }
  .cb-check { opacity: 0; transition: opacity 0.15s; }
  .cb-wrap input:checked ~ .cb-box .cb-check { opacity: 1; }

  /* ── Task body ── */
  .tl-task-body { min-width: 0; }
  .tl-task-title {
    font-weight: 600;
    font-size: 15px;
    letter-spacing: -0.01em;
    margin-bottom: 2px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tl-task.done .tl-task-title {
    text-decoration: line-through;
    color: var(--muted);
  }
  .tl-task-desc {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tl-badge {
    display: inline-block;
    margin-top: 6px;
    font-family: var(--mono);
    font-size: 9px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding: 2px 7px;
    border: 1px solid;
  }
  .tl-badge-done    { color: var(--success); border-color: var(--success); background: rgba(71,255,160,0.07); }
  .tl-badge-pending { color: var(--muted);   border-color: var(--border); }

  /* ── Actions ── */
  .tl-actions {
    display: flex;
    gap: 6px;
    opacity: 0;
    transition: opacity 0.15s;
    flex-shrink: 0;
  }
  .tl-task:hover .tl-actions,
  .tl-task.editing .tl-actions { opacity: 1; }

  /* ── Edit mode ── */
  .tl-edit-area { grid-column: 1 / -1; }
  .tl-edit-fields {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 10px;
    margin-bottom: 12px;
  }
  .tl-edit-footer {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .tl-edit-footer-actions { margin-left: auto; display: flex; gap: 8px; }
  .tl-edit-check-label {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    font-family: var(--mono);
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  /* ── Empty / loading ── */
  .tl-empty {
    text-align: center;
    padding: 56px 20px;
    border: 1px dashed var(--border);
  }
  .tl-empty-icon { font-size: 28px; opacity: 0.2; margin-bottom: 10px; }
  .tl-empty-text {
    font-family: var(--mono);
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .tl-loading {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 40px 0;
    font-family: var(--mono);
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 0.1em;
  }
  .tl-loading-bar {
    width: 80px; height: 2px;
    background: var(--border);
    overflow: hidden;
    position: relative;
  }
  .tl-loading-bar::after {
    content: '';
    position: absolute;
    top: 0; left: -40px;
    width: 40px; height: 100%;
    background: var(--accent);
    animation: slide 1s ease-in-out infinite;
  }
  @keyframes slide { from { left: -40px; } to { left: 80px; } }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

const Checkbox = ({ checked, onChange }) => (
  <label className="cb-wrap">
    <input type="checkbox" checked={checked} onChange={onChange} />
    <div className="cb-box">
      <svg className="cb-check" width="11" height="8" viewBox="0 0 11 8" fill="none">
        <path d="M1 4L4 7L10 1" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  </label>
);

const TaskList = ({ token }) => {
  const [tasks, setTasks]           = useState([]);
  const [newTask, setNewTask]       = useState({ title: '', description: '' });
  const [editingId, setEditingId]   = useState(null);
  const [editTask, setEditTask]     = useState({ title: '', description: '', completed: false });
  const [filter, setFilter]         = useState('all');
  const [loading, setLoading]       = useState(true);

  const api = axios.create({
    baseURL: 'http://localhost:5000',
    headers: { Authorization: `Bearer ${token}` },
  });

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } finally {
      setLoading(false);
    }
  };

  const createTask = async () => {
    if (!newTask.title.trim()) return;
    await api.post('/tasks', newTask);
    setNewTask({ title: '', description: '' });
    fetchTasks();
  };

  const updateTask = async (id) => {
    await api.put(`/tasks/${id}`, editTask);
    setEditingId(null);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const toggleComplete = async (task) => {
    await api.put(`/tasks/${task.id}`, { ...task, completed: !task.completed });
    fetchTasks();
  };

  const doneCount    = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - doneCount;
  const progress     = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  const filtered = tasks.filter(t => {
    if (filter === 'done')    return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  return (
    <>
      <style>{styles}</style>
      <div className="tl-root">

        {/* ── Add Task ── */}
        <p className="tl-label">New Task</p>
        <div className="tl-add-card">
          <div className="tl-add-card-corner" />
          <div className="tl-add-fields">
            <input
              className="tl-input"
              placeholder="Task title"
              value={newTask.title}
              onChange={e => setNewTask({ ...newTask, title: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && createTask()}
            />
            <input
              className="tl-input"
              placeholder="Description (optional)"
              value={newTask.description}
              onChange={e => setNewTask({ ...newTask, description: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && createTask()}
            />
          </div>
          <button
            className="tl-btn tl-btn-primary"
            onClick={createTask}
            disabled={!newTask.title.trim()}
          >
            + Add Task
          </button>
        </div>

        {/* ── Stats ── */}
        {tasks.length > 0 && (
          <>
            <div className="tl-stats">
              <div className="tl-stat">
                <span className="tl-stat-val c-accent">{tasks.length}</span>
                <span className="tl-stat-label">Total</span>
              </div>
              <div className="tl-stat">
                <span className="tl-stat-val c-success">{doneCount}</span>
                <span className="tl-stat-label">Done</span>
              </div>
              <div className="tl-stat">
                <span className="tl-stat-val c-warn">{pendingCount}</span>
                <span className="tl-stat-label">Pending</span>
              </div>
              <div className="tl-stat">
                <span className="tl-stat-val">{progress}%</span>
                <span className="tl-stat-label">Progress</span>
              </div>
            </div>
            <div className="tl-progress-wrap">
              <div className="tl-progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </>
        )}

        {/* ── Task List ── */}
        <p className="tl-label">Tasks</p>

        <div className="tl-filters">
          {['all', 'pending', 'done'].map(f => (
            <button
              key={f}
              className={`tl-filter ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="tl-loading">
            <div className="tl-loading-bar" /> Fetching tasks…
          </div>
        ) : filtered.length === 0 ? (
          <div className="tl-empty">
            <div className="tl-empty-icon">◫</div>
            <div className="tl-empty-text">
              {filter === 'all' ? 'No tasks yet — add one above' : `No ${filter} tasks`}
            </div>
          </div>
        ) : (
          <div className="tl-list">
            {filtered.map((task, i) => (
              <div
                key={task.id}
                className={`tl-task ${task.completed ? 'done' : ''} ${editingId === task.id ? 'editing' : ''}`}
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                <span className="tl-task-id">#{String(task.id).padStart(3, '0')}</span>

                {editingId === task.id ? (
                  <div className="tl-edit-area">
                    <div className="tl-edit-fields">
                      <input
                        className="tl-input"
                        value={editTask.title}
                        onChange={e => setEditTask({ ...editTask, title: e.target.value })}
                        placeholder="Title"
                        autoFocus
                      />
                      <input
                        className="tl-input"
                        value={editTask.description}
                        onChange={e => setEditTask({ ...editTask, description: e.target.value })}
                        placeholder="Description"
                      />
                    </div>
                    <div className="tl-edit-footer">
                      <label className="tl-edit-check-label">
                        <Checkbox
                          checked={editTask.completed}
                          onChange={e => setEditTask({ ...editTask, completed: e.target.checked })}
                        />
                        Mark complete
                      </label>
                      <div className="tl-edit-footer-actions">
                        <button className="tl-btn tl-btn-ghost" onClick={() => setEditingId(null)}>Cancel</button>
                        <button className="tl-btn tl-btn-save" onClick={() => updateTask(task.id)}>✓ Save</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <Checkbox checked={task.completed} onChange={() => toggleComplete(task)} />
                    <div className="tl-task-body">
                      <div className="tl-task-title">{task.title}</div>
                      {task.description && (
                        <div className="tl-task-desc">{task.description}</div>
                      )}
                      <span className={`tl-badge ${task.completed ? 'tl-badge-done' : 'tl-badge-pending'}`}>
                        {task.completed ? 'Done' : 'Pending'}
                      </span>
                    </div>
                    <div className="tl-actions">
                      <button
                        className="tl-btn tl-btn-ghost"
                        onClick={() => { setEditingId(task.id); setEditTask({ ...task }); }}
                      >
                        Edit
                      </button>
                      <button className="tl-btn tl-btn-danger" onClick={() => deleteTask(task.id)}>✕</button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default TaskList;