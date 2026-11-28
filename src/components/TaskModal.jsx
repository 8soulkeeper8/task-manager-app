import React, { useEffect, useState } from 'react';

const emptyForm = {
  title: '',
  description: '',
  deadline: '',
  project: '',
  isImportant: false,
  files: [],
};

const TaskModal = ({ selectedTask, projects, onSave, onClose }) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (selectedTask) {
      setForm({
        title: selectedTask.title || '',
        description: selectedTask.description || '',
        deadline: selectedTask.deadline || '',
        project: selectedTask.project || '',
        isImportant: Boolean(selectedTask.isImportant),
        files: selectedTask.files || [],
      });
    } else {
      setForm(emptyForm);
    }
  }, [selectedTask]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const setField = (field, value) => setForm((currentForm) => ({ ...currentForm, [field]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.title.trim()) return;
    onSave({ ...form, title: form.title.trim(), description: form.description.trim() });
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files || []).map((file) => ({ name: file.name, size: file.size, type: file.type }));
    setField('files', files);
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="task-modal-title">
        <div className="modal-heading">
          <div>
            <p className="eyebrow">{selectedTask ? 'Редактирование' : 'Новая запись'}</p>
            <h2 id="task-modal-title">{selectedTask ? 'Изменить задачу' : 'Добавить задачу'}</h2>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Закрыть">×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="field-label" htmlFor="task-title">Название задачи <span>*</span></label>
          <input
            id="task-title"
            className="text-input"
            type="text"
            placeholder="Например, записаться к врачу"
            value={form.title}
            onChange={(event) => setField('title', event.target.value)}
            autoFocus
            required
          />

          <label className="field-label" htmlFor="task-description">Описание <span className="optional">необязательно</span></label>
          <textarea
            id="task-description"
            className="text-input textarea-input"
            placeholder="Добавьте детали, чтобы ничего не забыть"
            value={form.description}
            onChange={(event) => setField('description', event.target.value)}
            rows="3"
          />

          <div className="form-grid">
            <div>
              <label className="field-label" htmlFor="task-deadline">Срок</label>
              <input id="task-deadline" className="text-input" type="date" value={form.deadline} onChange={(event) => setField('deadline', event.target.value)} />
            </div>
            <div>
              <label className="field-label" htmlFor="task-project">Проект</label>
              <input
                id="task-project"
                className="text-input"
                type="text"
                list="project-options"
                placeholder="Например, Личное"
                value={form.project}
                onChange={(event) => setField('project', event.target.value)}
              />
              <datalist id="project-options">{projects.map((project) => <option value={project} key={project} />)}</datalist>
            </div>
          </div>

          <div className="modal-options">
            <label className="important-toggle">
              <input type="checkbox" checked={form.isImportant} onChange={(event) => setField('isImportant', event.target.checked)} />
              <span className="custom-checkbox">✓</span>
              <span>Отметить как важное</span>
            </label>
            <label className="file-button">
              <input type="file" multiple onChange={handleFileChange} />
              <span aria-hidden="true">⊕</span> Прикрепить файл
            </label>
          </div>
          {form.files.length > 0 && <p className="file-summary">Файлов прикреплено: {form.files.length}</p>}

          <div className="modal-actions">
            <button className="secondary-button" type="button" onClick={onClose}>Отмена</button>
            <button className="primary-button" type="submit">{selectedTask ? 'Сохранить изменения' : 'Сохранить задачу'}</button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default TaskModal;
