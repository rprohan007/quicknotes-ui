import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// DUMMY DATA for this page
const dummyProjectDetails = {
  id: '1',
  name: 'Web Tech Mini-Project',
  lists: [
    { 
      id: 'list1', 
      title: 'To-Do', 
      tasks: [
        { id: 'task1', title: 'Build the UI', content: 'Create all React components and CSS.' },
        { id: 'task2', title: 'Design Database Schema', content: 'Plan the User, Project, and Task models.' },
      ]
    },
    { 
      id: 'list2', 
      title: 'In Progress', 
      tasks: [
        { id: 'task3', title: 'Setup Authentication', content: 'Build the register/login backend routes.' },
      ]
    },
    { 
      id: 'list3', 
      title: 'Done', 
      tasks: [
        { id: 'task4', title: 'Create React App', content: 'Initialize the client-side project.' },
      ]
    }
  ]
};

const ProjectPage = () => {
  const { id } = useParams(); // Gets the 'id' from the URL (e.g., /project/1)
  const [project, setProject] = useState(dummyProjectDetails);

  return (
    <div>
      <div className="project-header">
        <h2>{project.name}</h2>
        <button className="share-btn">Share Project</button>
      </div>

      <div className="project-board">
        {project.lists.map(list => (
          <div key={list.id} className="task-list">
            <h3>{list.title}</h3>
            {list.tasks.map(task => (
              <div key={task.id} className="task-card">
                <h4>{task.title}</h4>
                <p>{task.content}</p>
              </div>
            ))}
            <button className="add-task-btn">+ Add a task</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectPage;