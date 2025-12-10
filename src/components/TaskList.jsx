import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { reorderTasks } from '../store/slices/tasksSlice';
import TaskItem from './TaskItem';
import './TaskList.css';

const SortableTaskItem = ({ task }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskItem task={task} />
    </div>
  );
};

const TaskList = () => {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const filters = useAppSelector((state) => state.filters);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = tasks.findIndex((task) => task.id === active.id);
      const newIndex = tasks.findIndex((task) => task.id === over.id);

      dispatch(reorderTasks({ startIndex: oldIndex, endIndex: newIndex }));
    }
  };

  // Filter tasks based on current filters
  const filteredTasks = tasks.filter((task) => {
    // Status filter
    if (filters.statusFilter === 'active' && task.completed) return false;
    if (filters.statusFilter === 'completed' && !task.completed) return false;

    // Search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      if (
        !task.title.toLowerCase().includes(query) &&
        !task.description.toLowerCase().includes(query)
      ) {
        return false;
      }
    }

    // Category filter
    if (filters.categoryFilter && task.category !== filters.categoryFilter) {
      return false;
    }

    // Priority filter
    if (filters.priorityFilter !== 'all' && task.priority !== filters.priorityFilter) {
      return false;
    }

    return true;
  });

  if (filteredTasks.length === 0) {
    return (
      <div className="task-list-empty">
        <p>No tasks found. {tasks.length === 0 ? 'Create your first task!' : 'Try adjusting your filters.'}</p>
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={filteredTasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <div className="task-list" role="list" aria-label="Task list">
          {filteredTasks.map((task) => (
            <SortableTaskItem key={task.id} task={task} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};

export default TaskList;

