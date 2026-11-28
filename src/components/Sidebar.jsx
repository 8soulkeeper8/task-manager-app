import React from 'react';

const navItems = [
  { id: 'all', label: 'Все задачи', icon: '▦', countKey: 'all' },
  { id: 'today', label: 'Сегодня', icon: '◷', countKey: 'today' },
  { id: 'important', label: 'Важное', icon: '☆', countKey: 'important' },
  { id: 'completed', label: 'Завершённые', icon: '✓', countKey: 'completed' },
];

const Sidebar = ({ activeView, selectedProject, counts, projects, onSelectView, onSelectProject, onNewTask }) => (
  <aside className="sidebar">
    <div className="sidebar-inner">
      <div className="sidebar-brand">
        <div className="brand-symbol" aria-hidden="true">tl</div>
        <div>
          <strong>ToDo</strong>
          <span>LifeStyle</span>
        </div>
      </div>

      <button className="new-task-button" type="button" onClick={onNewTask}>
        <span aria-hidden="true">+</span>
        Добавить задачу
      </button>

      <nav className="main-nav" aria-label="Навигация по задачам">
        <p className="nav-label">Рабочее пространство</p>
        {navItems.map((item) => (
          <button
            className={`nav-item ${activeView === item.id && !selectedProject ? 'is-active' : ''}`}
            key={item.id}
            type="button"
            onClick={() => onSelectView(item.id)}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
            <span className="nav-count">{counts[item.countKey]}</span>
          </button>
        ))}
      </nav>

      <div className="projects-nav">
        <div className="projects-heading">
          <p className="nav-label">Проекты</p>
          <span className="project-total">{projects.length}</span>
        </div>
        {projects.length === 0 ? (
          <p className="projects-empty">Проекты появятся здесь</p>
        ) : (
          projects.map((project, index) => (
            <button
              className={`project-item ${selectedProject === project ? 'is-active' : ''}`}
              key={project}
              type="button"
              onClick={() => onSelectProject(project)}
            >
              <span className={`project-color project-color--${index % 4}`} aria-hidden="true" />
              <span>{project}</span>
            </button>
          ))
        )}
      </div>

      <div className="sidebar-footer">
        <div className="focus-note">
          <span className="focus-note-icon" aria-hidden="true">✦</span>
          <div>
            <strong>Маленькие шаги</strong>
            <span>приводят к большим изменениям</span>
          </div>
        </div>
      </div>
    </div>
  </aside>
);

export default Sidebar;
