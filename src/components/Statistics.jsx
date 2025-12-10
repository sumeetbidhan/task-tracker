import { useAppSelector } from '../store/hooks';
import { getTaskStatistics } from '../utils/taskUtils';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Statistics.css';

const Statistics = () => {
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const stats = getTaskStatistics(tasks);

  const statusData = [
    { name: 'Completed', value: stats.completed, color: '#27ae60' },
    { name: 'Active', value: stats.active, color: '#3498db' },
  ];

  const priorityData = [
    { name: 'High', value: stats.highPriority, color: '#e74c3c' },
    { name: 'Medium', value: stats.mediumPriority, color: '#f39c12' },
    { name: 'Low', value: stats.lowPriority, color: '#27ae60' },
  ];

  return (
    <div className="statistics">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{stats.completed}</div>
          <div className="stat-label">Completed</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{stats.active}</div>
          <div className="stat-label">Active</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{stats.completionRate}%</div>
          <div className="stat-label">Completion Rate</div>
        </div>
      </div>

      {stats.total > 0 && (
        <div className="charts-container">
          <div className="chart-card">
            <h3>Status Overview</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h3>Priority Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3498db">
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {stats.total === 0 && (
        <div className="no-stats">
          <p>No tasks yet. Create some tasks to see statistics!</p>
        </div>
      )}
    </div>
  );
};

export default Statistics;

