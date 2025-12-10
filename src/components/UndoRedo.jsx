import { useEffect, useCallback } from 'react';
import { Undo2, Redo2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { undo, redo } from '../store/slices/historySlice';
import { setTasks } from '../store/slices/tasksSlice';
import './UndoRedo.css';

const UndoRedo = () => {
  const dispatch = useAppDispatch();
  const history = useAppSelector((state) => state.history);
  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;

  const handleUndo = useCallback(() => {
    if (history.past.length > 0) {
      const previousState = history.past[history.past.length - 1];
      dispatch(undo());
      if (previousState) {
        dispatch(setTasks(previousState));
      }
    }
  }, [dispatch, history.past]);

  const handleRedo = useCallback(() => {
    if (history.future.length > 0) {
      const nextState = history.future[0];
      dispatch(redo());
      if (nextState) {
        dispatch(setTasks(nextState));
      }
    }
  }, [dispatch, history.future]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }

      // Ctrl+Z or Cmd+Z for undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      }
      // Ctrl+Y or Cmd+Shift+Z for redo
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        handleRedo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleRedo]);

  return (
    <div className="undo-redo">
      <button
        onClick={handleUndo}
        disabled={!canUndo}
        className="btn-undo-redo"
        aria-label="Undo last action"
        title="Undo (Ctrl+Z)"
      >
        <Undo2 size={16} />
        <span>Undo</span>
      </button>
      <button
        onClick={handleRedo}
        disabled={!canRedo}
        className="btn-undo-redo"
        aria-label="Redo last action"
        title="Redo (Ctrl+Y)"
      >
        <Redo2 size={16} />
        <span>Redo</span>
      </button>
    </div>
  );
};

export default UndoRedo;

