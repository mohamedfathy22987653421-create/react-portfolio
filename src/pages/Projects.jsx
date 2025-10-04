import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../redux/actions/projectsActions';
import './Projects.css';

const Projects = () => {
  const dispatch = useDispatch();
  const { projects, loading, error } = useSelector((state) => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  return (
    <div className="projects-page">
      <h1>My GitHub Projects</h1>

      {loading && <p>Loading projects...</p>}
      {error && <p className="error">Failed to load projects: {error}</p>}

      <div className="project-list">
        {projects.map((repo) => (
          <div className="project-card" key={repo.id}>
            <h3>{repo.name}</h3>
            <p>{repo.description || "No description available."}</p>
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
              View on GitHub
            </a>
            {repo.stargazers_count !== undefined && (
              <p>⭐ {repo.stargazers_count}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;