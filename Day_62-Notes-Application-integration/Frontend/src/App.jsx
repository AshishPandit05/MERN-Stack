import React from "react";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

const App = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const [allNotes, setAllNotes] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);

    // api call
    let res = await axios.post("http://localhost:3000/notes/create", formData);

    setFormData({
      title: "",
      description: "",
    });
  };
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const getAllNotes = async () => {
    try {
      let res = await axios.get("http://localhost:3000/notes/allNotes");
      console.log(res);
      setAllNotes(res.data.data);
    } catch (error) {
      console.log("error in get all api", error);
    }
  };

  useEffect(() => {
    getAllNotes();
  }, []);

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <div className="min-h-screen bg-gray-50 px-4 py-12">
          <div className="mx-auto max-w-3xl">
            {/* Header */}
            <div className="mb-10">
              <h1 className="text-3xl font-bold text-gray-900">My Notes</h1>

              <p className="mt-2 text-gray-500">
                Capture your thoughts and ideas.
              </p>
            </div>

            {/* Note Form */}

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <input
                onChange={handleChange}
                value={formData.title} // two way binding
                name="title"
                placeholder="Note title"
                className="mb-4 w-full rounded-xl border border-gray-200 px-4 py-3 text-lg font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <textarea
                onChange={handleChange}
                value={formData.description} // two way binding
                name="description"
                placeholder="Write your description..."
                rows="4"
                className="mb-5 w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <div className="flex justify-end">
                <button className="rounded-xl bg-gray-900 px-6 py-3 font-medium text-white transition hover:bg-gray-700 active:scale-95">
                  + Add Note
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default App;
