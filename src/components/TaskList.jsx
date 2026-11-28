import React from 'react';

const formatDeadline = (deadline) => {
  if (!deadline) return 'Без срока';
  const date = new Date(`${deadline}T00:00:00`);
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(date);
};

const isOverdue = (deadline) => {
  if (!deadline) return false;
  const endOfDay = new Date(`${deadline}T23:59:59`);
  return endOfDay < new Date();
};

const TaskList = ({ tasks, totalTasks, activeView, search, onToggle, onDelete, onEdit, onCreate }) => {
  if (tasks.length === 0) {
    const isFiltered = Boolean(search) || activeView !== 'all' || totalTasks > 0;
    return (
      <div className="empty-state">
        <div className="empty-illustration" aria-hidden="true">
          <span className="empty-sun" />
          <span className="empty-line empty-line--one" />
          <span className="empty-line empty-line--two" />
          <span className="empty-leaf empty-leaf--one" />
          <span className="empty-leaf empty-leaf--two" />
        </div>
        <h2>{isFiltered ? 'Здесь пока пусто' : 'Начните с одной задачи'}</h2>
        <p>
          {isFiltered ? 'Попробуйте изменить фильтр или поисковый запрос.' : 'Запишите то, что давно не даёт покоя. Так легче сделать первый шаг.'}
        </p>
        {!isFiltered && (
          <button className="primary-button" type="button" onClick={onCreate}>Создать первую задачу</button>
        )}
      </div>
    );
  }

  return (
    <div className="task-list" aria-live="polite">
      {tasks.map((task) => (
        <article className={`task-card ${task.completed ? 'is-completed' : ''}`} key={task.id}>
          <button
            className="task-check"
            type="button"
            onClick={() => onToggle(task.id)}
            aria-label={task.completed ? `Вернуть задачу «${task.title}»` : `Завершить задачу «${task.title}»`}
            aria-pressed={task.completed}
          >
            {task.completed && '✓'}
          </button>
          <div className="task-main">
            <div className="task-card-heading">
              <h2>{task.title}</h2>
              {task.isImportant && <span className="important-badge">Важное</span>}
            </div>
            {task.description && <p className="task-description">{task.description}</p>}
            <div className="task-meta">
              <span className={`task-meta-item ${isOverdue(task.deadline) && !task.completed ? 'is-overdue' : ''}`}>
                <span aria-hidden="true">◷</span>
                {formatDeadline(task.deadline)}
              </span>
              {task.project && (
                <span className="task-meta-item">
                  <span className="meta-project-dot" aria-hidden="true" />
                  {task.project}
                </span>
              )}
              {task.files?.length > 0 && (
                <span className="task-meta-item"><span aria-hidden="true">⌕</span>{task.files.length}</span>
              )}
            </div>
          </div>
          <div className="task-actions">
            <button type="button" onClick={() => onEdit(task)} aria-label={`Изменить задачу «${task.title}»`}>Изменить</button>
            <button type="button" className="delete-action" onClick={() => onDelete(task.id)} aria-label={`Удалить задачу «${task.title}»`}>Удалить</button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default TaskList;
