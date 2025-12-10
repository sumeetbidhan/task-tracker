import { useState } from 'react';
import { Provider } from 'react-redux';
import { ClipboardList, Plus, Minus, BarChart3 } from 'lucide-react';
import { store } from './store/store';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filters from './components/Filters';
import Search from './components/Search';
import Statistics from './components/Statistics';
import UndoRedo from './components/UndoRedo';
import ExportImport from './components/ExportImport';
import Share from './components/Share';
import './App.css';

const AppContent = () => {
  const [showForm, setShowForm] = useState(false);
  const [showStats, setShowStats] = useState(false);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <ClipboardList size={32} />
          <h1>Task Tracker</h1>
        </div>
        <p className="subtitle">Manage your tasks efficiently</p>
      </header>

      <main className="app-main">
        <div className="toolbar">
          <div className="toolbar-left">
            <button
              onClick={() => setShowForm(!showForm)}
              className={`btn btn-icon-only ${showForm ? 'active' : ''}`}
              aria-label={showForm ? 'Hide task form' : 'Show task form'}
              title={showForm ? 'Hide form' : 'Add task'}
            >
              {showForm ? <Minus size={20} /> : <Plus size={20} />}
            </button>
            <button
              onClick={() => setShowStats(!showStats)}
              className={`btn btn-icon-only ${showStats ? 'active' : ''}`}
              aria-label={showStats ? 'Hide statistics' : 'Show statistics'}
              title={showStats ? 'Hide stats' : 'Show stats'}
            >
              <BarChart3 size={20} />
            </button>
          </div>
          <div className="toolbar-right">
            <UndoRedo />
            <ExportImport />
            <Share />
          </div>
        </div>

        {showStats && (
          <div className="section">
            <Statistics />
          </div>
        )}

        {showForm && (
          <div className="section">
            <TaskForm onClose={() => setShowForm(false)} />
          </div>
        )}

        <div className="section">
          <Search />
        </div>

        <div className="section">
          <Filters />
        </div>

        <div className="section">
          <TaskList />
        </div>
      </main>

      <footer className="app-footer">
        <p>Task Tracker App - Built with React & Redux</p>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
};

export default App;
