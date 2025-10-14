import React from "react";
import { useState, useEffect, useRef } from "react";
import { v4 as uuidv4 } from "uuid";
import { ToastContainer, toast } from "react-toastify";
import { categorizeLocal, categoryColors } from "../Categories/categorize";

const Manager = () => {
  const [form, setForm] = useState({ title: "", description: "" });
  const [notes, setNotes] = useState([]);
  const [plus, setPlus] = useState(false);
  const [showNote, setShowNote] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);
  const noteRef = useRef();

  useEffect(() => {
    let newNotes = localStorage.getItem("notes");
    if (newNotes) setNotes(JSON.parse(newNotes));
  }, []);

  const handleAdd = () => {
    if (form.title.length === 0 || form.description.length === 0) {
      toast.error("Note can't be left blank", { theme: "dark" });
      setPlus(true);
      return;
    }
    const category = categorizeLocal(form.title);
    const colorClass = categoryColors[category] || categoryColors["Personal"];
    const updatedNotes = [
      ...notes,
      { ...form, id: uuidv4(), category, colorClass },
    ];
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
    setForm({ title: "", description: "" });
    setPlus(false);
    setShowNote(false);
  };

  const handleBack = () => {
    setForm({ title: "", description: "" });
    let newNotes = localStorage.getItem("notes");
    if (newNotes) setNotes(JSON.parse(newNotes));
    setPlus(false);
    setShowNote(false);
  };

  const handleEdit = (item) => {
    let newNotes = notes.filter((i) => i.id !== item.id);
    setNotes(newNotes);
    setForm({ title: item.title, description: item.description });
    setPlus(true);
  };

  const handleDelete = (id) => {
    let conf = confirm("Do you surely want to delete this note?");
    if (conf) {
      let newNotes = notes.filter((item) => item.id !== id);
      setNotes(newNotes);
      localStorage.setItem("notes", JSON.stringify(newNotes));
      setForm({ title: "", description: "" });
      setPlus(false);
      setShowNote(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const filteredNotes = notes.filter((item) => {
    return(
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  });

  return (
    <div className="min-h-[89vh] bg-[#1C0221] text-white transition-colors duration-500">
      <ToastContainer theme="dark" />
      {!plus && <input
      type="text"
      placeholder="Search notes..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-3/4 mx-auto block p-3 mt-8 rounded-lg bg-[#2A0E2E] text-white outline-none hover:bg-[#491149] transition-all ease-in-out duration-100"
      />
    }

      {/* Add/Edit Note */}
      {plus && (
        <div>
          <div className="mt-20 md:mt-4 flex flex-col justify-center items-center space-y-2 md:space-y-6">
            <input
              onChange={handleChange}
              value={form.title}
              name="title"
              type="text"
              placeholder="Title"
              className="w-3/4 p-4 rounded-xl bg-[#2A0E2E] text-gray-100 
              placeholder-gray-400 border-b-2 border-[#7B5E7B]/60
              focus:outline-none focus:border-[#9c589c] 
              text-3xl font-bold shadow-lg shadow-black/20
              transition-all duration-300"
            />

            <textarea
              onChange={handleChange}
              value={form.description}
              name="description"
              placeholder="Start typing..."
              className="w-3/4 min-h-[50vh] md:min-h-[70vh] p-5 rounded-2xl bg-[#2A0E2E] text-gray-100 
              placeholder-gray-400 border border-[#7B5E7B]/40
              focus:outline-none focus:ring-2 focus:ring-[#9c589c] 
              shadow-xl shadow-black/20 resize-none
              transition-all duration-300"
            />
          </div>

          <div>
            <button
              className="cursor-pointer text-2xl bg-[#9c589c] hover:bg-[#703870] 
              rounded-xl px-8 py-3 fixed bottom-8 right-8 shadow-lg 
              hover:scale-105 transition-all duration-300"
              onClick={handleAdd}
            >
              ADD
            </button>

            {showNote && (
              <button
                className="cursor-pointer text-2xl bg-red-500 hover:bg-red-700 
                rounded-xl px-8 py-3 fixed bottom-8 left-8 shadow-lg 
                hover:scale-105 transition-all duration-300"
                onClick={() => handleDelete(selectedNote.id)}
              >
                DELETE
              </button>
            )}

            <button
              onClick={handleBack}
              className=" md:mt-4 px-6 py-2 bg-[#9c589c] text-white rounded-lg 
              hover:bg-[#703870] absolute top-17 md:top-20 left-3 md:left-5 cursor-pointer 
              shadow-md hover:scale-105 transition-all duration-300"
            >
              Back
            </button>
          </div>
        </div>
      )}

      {!plus && !showNote && (
        <div>
          <div className="notesContainer flex justify-center items-center flex-wrap gap-6 m-10">
            {filteredNotes.length > 0 ? (
              filteredNotes.map((item, index) => (
                <div
                  ref={noteRef}
                  onClick={() => {
                    setShowNote(true);
                    handleEdit(item);
                    setSelectedNote(item);
                  }}
                  key={index}
                  className={`note w-72 h-64 p-6 rounded-3xl 
                relative cursor-pointer shadow-lg 
                hover:shadow-2xl hover:scale-105 
                transition-all duration-300 ${item.colorClass}`}
                >
                  <h1 className="absolute left-5 top-5 font-bold text-2xl line-clamp-1">
                    {item.title}
                  </h1>
                  <p className="mt-14 text-base line-clamp-6">
                    {item.description}
                  </p>
                </div>
              ))
            ) : searchTerm && notes.length > 0 ? (
              <div className="flex flex-col justify-center items-center md:min-h-[30vh] min-h-[15vh]">
                <span className="text-2xl md:text-4xl font-bold text-gray-300 animate-pulse w-full mx-auto text-center">
                  No matches found
                </span>
              </div>
            ) : (
              <div className="flex flex-col justify-center items-center min-h-[80vh]">
                <span className="text-2xl md:text-4xl font-bold text-gray-300 animate-pulse">
                  No notes added yet! 
                </span>
              </div>
            )}
          </div>

          <div className="fixed right-8 bottom-8">
            <button
              onClick={() => setPlus(true)}
              className="bg-[#9c589c] rounded-full p-6 cursor-pointer 
              hover:bg-[#703870] hover:rotate-180 
              shadow-lg hover:shadow-2xl 
              transition-all duration-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="36px"
                viewBox="0 -960 960 960"
                width="36px"
                fill="#ffffff"
              >
                <path d="M433-95v-338H95v-94h338v-339h94v339h339v94H527v338h-94Z" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Manager;
