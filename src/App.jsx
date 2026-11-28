import React, { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';

const STORAGE_KEY = 'todo-lifestyle-tasks';

const initialTasks = [];

const readTasks = () => {
  try {
    const savedTasks = window.localStorage.getItem(STORAGE_KEY);
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  } catch {
    return initialTasks;
  }
};

const isToday = (date) => {
  if (!date) return false;
  const today = new Date();
  const taskDate = new Date(`${date}T00:00:00`);
  return taskDate.getFullYear() === today.getFullYear()
    && taskDate.getMonth() === today.getMonth()
    && taskDate.getDate() === today.getDate();
};

const App = () => {
  const [tasks, setTasks] = useState(readTasks);
  const [activeView, setActiveView] = useState('all');
  const [selectedProject, setSelectedProject] = useState('');
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(''), 2600);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const projects = useMemo(() => (
    [...new Set(tasks.map((task) => task.project).filter(Boolean))].sort()
  ), [tasks]);

  const counts = useMemo(() => ({
    all: tasks.filter((task) => !task.completed).length,
    today: tasks.filter((task) => !task.completed && isToday(task.deadline)).length,
    important: tasks.filter((task) => !task.completed && task.isImportant).length,
    completed: tasks.filter((task) => task.completed).length,
  }), [tasks]);

  const visibleTasks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return tasks
      .filter((task) => {
        if (activeView === 'today') return isToday(task.deadline) && !task.completed;
        if (activeView === 'important') return task.isImportant && !task.completed;
        if (activeView === 'completed') return task.completed;
        return !task.completed;
      })
      .filter((task) => !selectedProject || task.project === selectedProject)
      .filter((task) => {
        if (!normalizedSearch) return true;
        return [task.title, task.description, task.project]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(normalizedSearch));
      })
      .sort((first, second) => {
        if (first.isImportant !== second.isImportant) return first.isImportant ? -1 : 1;
        if (!first.deadline) return 1;
        if (!second.deadline) return -1;
        return first.deadline.localeCompare(second.deadline);
      });
  }, [activeView, search, selectedProject, tasks]);

  const openNewTask = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  const openEditTask = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const saveTask = (taskData) => {
    if (selectedTask) {
      setTasks((currentTasks) => currentTasks.map((task) => (
        task.id === selectedTask.id ? { ...task, ...taskData } : task
      )));
      setNotice('Задача обновлена');
    } else {
      setTasks((currentTasks) => [{
        ...taskData,
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        createdAt: new Date().toISOString(),
        completed: false,
      }, ...currentTasks]);
      setNotice('Задача добавлена');
    }
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  const toggleTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.map((task) => (
      task.id === taskId ? { ...task, completed: !task.completed } : task
    )));
  };

  const deleteTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
    setNotice('Задача удалена');
  };

  const selectView = (view) => {
    setActiveView(view);
    setSelectedProject('');
  };

  const selectProject = (project) => {
    setActiveView('all');
    setSelectedProject(project);
  };

  const pageTitle = selectedProject || {
    all: 'Все задачи',
    today: 'План на сегодня',
    important: 'Важное',
    completed: 'Завершённые',
  }[activeView];

  const pageDescription = selectedProject
    ? 'Задачи внутри выбранного проекта'
    : {
      all: 'Держите день в фокусе и не теряйте главное',
      today: 'То, что требует внимания сегодня',
      important: 'Задачи, которые нельзя отложить',
      completed: 'Ваши маленькие победы за всё время',
    }[activeView];

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        selectedProject={selectedProject}
        counts={counts}
        projects={projects}
        onSelectView={selectView}
        onSelectProject={selectProject}
        onNewTask={openNewTask}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="brand-mark" aria-label="ToDo LifeStyle">
            <span className="brand-dot" />
            <span>ToDo LifeStyle</span>
          </div>
          <div className="topbar-date">
            {new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())}
          </div>
        </header>

        <section className="content-wrap">
          <div className="page-heading">
            <div>
              <p className="eyebrow">Ваше пространство</p>
              <h1>{pageTitle}</h1>
              <p className="page-description">{pageDescription}</p>
            </div>
            <button className="primary-button primary-button--large" type="button" onClick={openNewTask}>
              <span className="button-plus" aria-hidden="true">+</span>
              Новая задача
            </button>
          </div>

          <div className="toolbar">
            <label className="search-box">
              <span className="search-icon" aria-hidden="true">⌕</span>
              <span className="sr-only">Поиск задач</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Найти задачу..."
              />
              {search && (
                <button className="clear-search" type="button" onClick={() => setSearch('')} aria-label="Очистить поиск">×</button>
              )}
            </label>
            <span className="result-count">{visibleTasks.length} {visibleTasks.length === 1 ? 'задача' : 'задач'}</span>
          </div>

          <TaskList
            tasks={visibleTasks}
            totalTasks={tasks.length}
            activeView={activeView}
            search={search}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={openEditTask}
            onCreate={openNewTask}
          />
        </section>
      </main>

      {isModalOpen && (
        <TaskModal
          selectedTask={selectedTask}
          projects={projects}
          onSave={saveTask}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedTask(null);
          }}
        />
      )}

      {notice && <div className="toast" role="status">{notice}</div>}
    </div>
  );
};

export default App;
