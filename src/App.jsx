import { useState } from "react";

import Header from "./components/Header";
import AddProject from "./components/AddProject";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Project 1",
      description: "Description of the project",
    },
    {
      id: 2,
      title: "Project 2",
      description: "Description of the project",
    },
    {
      id: 3,
      title: "Project 3",
      description: "Description of the project",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  function handleAddProject(newProject) {
    const project = {
      id: Date.now(),
      title: newProject.title,
      description: newProject.description,
    };

    setProjects([...projects, project]);
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <Header />

      <main>
        <AddProject onAddProject={handleAddProject} />

        <section className="projects-container">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <ProjectList projects={filteredProjects} />
        </section>
      </main>
    </div>
  );
}

export default App;