import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// DUMMY DATA for the UI
const dummyProjects = [
  { id: '1', name: 'Web Tech Mini-Project', description: 'Finish the collaborative task manager app.' },
  { id: '2', name: 'DSA Revisions', description: 'Review trees, graphs, and dynamic programming.' },
  { id: '3', name: 'Startup Idea', description: 'Brainstorm fintech app features.' },
];

const DashboardPage = () => {
  const [projects, setProjects] = useState(dummyProjects);

  return (
    <div>
      <div className="dashboard-header">
        <h2>Your Projects</h2>
        <button className="create-project-btn">Create New Project</button>
      </div>
      
      <div className="project-list">
        {projects.map(project => (
          <Link to={`/project/${project.id}`} key={project.id} className="project-card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;