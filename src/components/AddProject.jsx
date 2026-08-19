import { useState } from "react";

function AddProject({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const newProject = {
      title: title,
      description: description,
    };

    onAddProject(newProject);

    setTitle("");
    setDescription("");
  }

  return (
    <section className="add-project">
      <h2>Add Project</h2>

      <form onSubmit={handleSubmit}>
        <label>Title</label>

        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter project title"
        />

        <label>Description</label>

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Enter project description"
        ></textarea>

        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default AddProject;
