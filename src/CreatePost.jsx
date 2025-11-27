import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const [createPost, setCreatePost] = useState({
    title: "",
    description: "",
  });
  const navigate = useNavigate();

  const handleCreate = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createPost),
      });

      const data = await response.json();

      if (data.success) alert(data.message);
      navigate("/success");
    } catch (error) {
      console.error("Error in handleCreate");
    }
  };

  return (
    <div>
      <form onSubmit={handleCreate}>
        <input
          type="text"
          name="title"
          value={createPost.title}
          onChange={(event) =>
            setCreatePost({ ...createPost, title: event.target.value })
          }
        />

        <input
          type="text"
          name="description"
          value={createPost.description}
          onChange={(event) =>
            setCreatePost({ ...createPost, description: event.target.value })
          }
        />

        <button type="submit">Create </button>
      </form>
    </div>
  );
}
