import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    setTask((prevTasks) => [
      ...prevTasks,
      { title, details },
    ]);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    setTask((prevTasks) =>
      prevTasks.filter((_, index) => index !== idx)
    );
  };

  return (
    <div className="bg-slate-900 text-black p-5">
      <div className="flex mb-5 font-bold gap-105 text-slate-300 text-2xl">
        <span>Add Notes</span>
        <span>Recent Notes</span>
      </div>

      <form
        onSubmit={submitHandler}
        className="flex justify-between"
      >
        <div className="flex flex-col gap-4 mr-10 items-start w-2/5">

          {/* Note Heading */}
          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="px-5 py-2 border-2 border-slate-500 text-white bg-slate-700 outline-none w-full rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* Note Details */}
          <textarea
            placeholder="Write Details"
            className="px-5 py-2 h-20 border-2 w-full border-slate-500 text-white bg-slate-700 outline-none rounded"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <button
            type="submit"
            className="border-slate-500 bg-slate-700 text-white w-full border-2 outline-none rounded px-5 py-2 active:text-white active:bg-slate-600 font-bold"
          >
            Add Note
          </button>

          <img
            className="h-60 px-80 py-10 object-contain"
            src="https://cdn-icons-png.flaticon.com/512/2038/2038509.png"
            alt="Notes"
          />
        </div>

        <div className="flex flex-wrap gap-5 pl-30 border-l-2 items-start h-screen w-2/3 border-white overflow-auto">
          {task.map((elem, idx) => (
            <div
              key={idx}
              className='h-70 w-50 bg-cover bg-center overflow-auto wrap-break-word rounded-4xl bg-[url("https://img.freepik.com/free-vector/leafy-patterned-note-background_53876-97734.jpg?semt=ais_incoming&w=740&q=80")]'
            >
              <h2
                onClick={() => deleteNote(idx)}
                className="px-1 py-1 text-xs ml-38 mt-1 m-2 cursor-pointer"
              >
                <X />
              </h2>

              <h3 className="pl-5 font-bold text-2xl leading-tight">
                {elem.title}
              </h3>

              <p className="pl-5 mt-2 font-bold leading-tight text-gray-500 wrap-break-word">
                {elem.details}
              </p>
            </div>
          ))}
        </div>
      </form>
    </div>
  );
};

export default App;