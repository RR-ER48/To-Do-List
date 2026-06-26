import { useState } from "react";

export default function App() {
  const [list, setList] = useState([]);
  const [sortBy, setSortBy] = useState("original");

  function handleList(note) {
    setList((list) => [...list, note]);
  }

  function line(id) {
    setList((list) =>
      list.map((list) =>
        list.id === id ? { ...list, packed: !list.packed } : list,
      ),
    );
  }
  function deleteNote(id) {
    setList((list) => list.filter((list) => list.id !== id));
  }
  console.log(list);
  return (
    <div className="app">
      <Header />
      <Form handleList={handleList} />
      <NoteItems
        list={list}
        line={line}
        deleteNote={deleteNote}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      <Arrange sortBy={sortBy} setSortBy={setSortBy} />
    </div>
  );
}

function Header() {
  return <h1>To Do Note</h1>;
}

function Form({ handleList }) {
  const [note, setNote] = useState("");
  const [number, setNumber] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    if (!note) return; //guard clause
    const newNote = {
      id: Date.now(),
      number,
      note,
      packed: false,
    };
    handleList(newNote);

    setNote("");
    setNumber(0);
  }
  function handleToggle() {
    setIsOpen((isOpen) => !isOpen);
  }
  return (
    <form className="form" onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button>+</button>
      </div>
      {isOpen && (
        <select value={number} onChange={(e) => setNumber(+e.target.value)}>
          {Array.from({ length: 10 }, (_, i) => i).map((op) => (
            <option value={op} key={op}>
              {op}
            </option>
          ))}
        </select>
      )}
      <button onClick={handleToggle}>{isOpen ? "➖" : "➕"}</button>
    </form>
  );
}

function NoteItems({ list, line, deleteNote, sortBy, setSortBy }) {
  let sortNote;
  if (sortBy === "original") sortNote = list;
  if (sortBy === "description")
    sortNote = list.slice().sort((a, b) => a.note.localeCompare(b.note));
  if (sortBy === "number")
    sortNote = list.slice().sort((a, b) => a.number - b.number);

  return (
    <ul className="lists">
      {sortNote.map((list) => (
        <Items list={list} line={line} deleteNote={deleteNote} key={list.id} />
      ))}
    </ul>
  );
}

function Items({ list, line, deleteNote }) {
  return (
    <li className="list">
      <span style={list.packed ? { textDecoration: "line-through" } : {}}>
        {list.number > 0 && list.number} {list.note}
      </span>

      <button className="button" onClick={() => deleteNote(list.id)}>
        ❎
      </button>
      <button className="button" onClick={() => line(list.id)}>
        🟢
      </button>
    </li>
  );
}

function Arrange({ sortBy, setSortBy }) {
  return (
    <div>
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="original">Original list</option>
        <option value="description">Sorted by Alphabets</option>
        <option value="number">Sorted by Numbers</option>
      </select>
    </div>
  );
}
