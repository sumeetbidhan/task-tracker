import { Download, Upload } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setTasks } from '../store/slices/tasksSlice';
import { exportTasks, importTasks } from '../utils/taskUtils';
import './ExportImport.css';

const ExportImport = () => {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const nextId = useAppSelector((state) => state.tasks.nextId);

  const handleExport = () => {
    exportTasks(tasks);
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const importedTasks = await importTasks(file);
      if (Array.isArray(importedTasks)) {
        // Find the maximum ID from imported tasks
        const maxId = importedTasks.reduce((max, task) => {
          return Math.max(max, task.id || 0);
        }, 0);
        
        dispatch(
          setTasks({
            tasks: importedTasks,
            nextId: Math.max(maxId + 1, nextId),
          })
        );
        alert('Tasks imported successfully!');
      } else {
        throw new Error('Invalid file format');
      }
    } catch (error) {
      alert('Error importing tasks: ' + error.message);
    }

    // Reset input
    e.target.value = '';
  };

  return (
    <div className="export-import">
      <button onClick={handleExport} className="btn-export-import" aria-label="Export tasks">
        <Download size={16} />
        <span>Export</span>
      </button>
      <label className="btn-export-import btn-import">
        <Upload size={16} />
        <span>Import</span>
        <input
          type="file"
          accept=".json"
          onChange={handleImport}
          style={{ display: 'none' }}
          aria-label="Import tasks from file"
        />
      </label>
    </div>
  );
};

export default ExportImport;

