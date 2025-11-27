import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  const fetchPosts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/posts");

      const data = await response.json();

      setPosts(data.posts);
    } catch (error) {
      console.error("Error in fetchPosts ", error);
    }
  };

  const handlePostDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/posts/${id}`, {
        method: "DELETE",
      });
      fetchPosts();
    } catch (error) {
      console.error("error in delete in delete handler");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <h2>All Posts </h2>

      {posts.length === 0 && <p>No Post Yet </p>}
      {posts.map((prev) => (
        <div key={prev.id}>
          <h2 className="font-bold text-gray-700">{posts.title}</h2>
          <p className="font-bold text-gray-700">{posts.description}</p>

          <button
            className="bg-red-500 rounded-xl font-semibold text-white p-2 mt-2"
            onClick={() => navigate(`/edit/${prev.id}`)}
          >
            Edit
          </button>
          <button
            className="bg-blue-500 rounded-xl font-semibold text-white p-2 mt-2"
            onClick={() => handlePostDelete(prev.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
