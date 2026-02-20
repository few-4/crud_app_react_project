import React, { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !body) {
      alert("Please fill all the fields");
      return;
    }

    if (editingId) {
      setData(
        data.map((item) =>
          item.id === editingId ? { ...item, title, body } : item,
        ),
      );
      setEditingId(null);
      alert("Post updated!");
      setTitle("");
      setBody("");
      return;
    }

    const newPost = {
      title,
      body,
      userId: 1,
      id: data.length + 1,
    };
    setData((prev) => [...prev, newPost]);
    alert("Post added!");
    setTitle("");
    setBody("");
  };

  const editPost = (id) => {
    const item = data.find((item) => item.id === id);
    setTitle(item.title);
    setBody(item.body);
    setEditingId(id);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deletePost = (id) => {
    setData(data.filter((item) => item.id !== id));
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const datafetch = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_limit=12`,
      );
      const data = await datafetch.json();
      setData(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-wrap gap-4 p-10 justify-between min-h-screen bg-black">
      <div className="w-full flex flex-col items-center gap-5 justify-center border border-purple-500 p-10 rounded-xl">
        <form
          className="flex flex-col gap-5 items-center"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            placeholder="Title"
            className="border text-white border-purple-500 rounded-lg px-4 py-2 w-100"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Body"
            className="border text-white border-purple-500 rounded-lg px-4 py-2 w-100"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <button className="bg-purple-400 text-black px-4 py-2 rounded-lg cursor-pointer">
            {editingId ? "Update Post" : "Add Post"}
          </button>
        </form>
        <h1 className="text-white text-2xl font-bold">
          Total Posts: <span className="text-purple-400">{data.length}</span>
        </h1>
      </div>
      {loading && (
        <p className="text-white w-full text-center text-2xl">Loading...</p>
      )}
      {data.map((item) => {
        return (
          <div
            key={item.id}
            className="w-80 p-6 rounded-2xl shadow-md border border-purple-500 bg-black text-white hover:shadow-xl transition duration-300 flex flex-col justify-between"
          >
            <div>
              <h2 className="text-2xl font-bold mb-3">{item.title}</h2>
              <p className="text-gray-500 leading-relaxed">{item.body}</p>
            </div>

            <div className="flex gap-2 w-full justify-between">
              <button
                onClick={() => deletePost(item.id)}
                className="bg-red-400 text-black px-4 py-2 rounded-lg cursor-pointer"
              >
                Delete
              </button>
              <button
                className="bg-purple-400 text-black px-4 py-2 rounded-lg cursor-pointer"
                onClick={() => editPost(item.id)}
              >
                Edit Post
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default App;
