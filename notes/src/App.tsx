import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Notes from './components /Notes';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedNotes = localStorage.getItem('notes');
    if (storedNotes) setNotes(JSON.parse(storedNotes));
  }, []);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  function addNote() {
    const note = {
      id: Date.now(),
      title: '# Untitled',
      content: '# Untitled',
    };
    setNotes((prev) => [...prev, note]);
    setActiveNoteId(note.id);
    navigate(`/notes/${note.id}`);
  }

  return (
    <div className="app-container">
      <nav className="nav-bar">
        <Link to="/" className="home-link">
          Главная
        </Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="main-container">
              <button className="create-btn" onClick={addNote}>
                Создать заметку
              </button>

              <div className="note-list">
                {notes.map((note) => (
                  <div
                    key={note.id}
                    className="note-item"
                    onClick={() => {
                      setActiveNoteId(note.id);
                      navigate(`/notes/${note.id}`);
                    }}>
                    {note.title.replace('# ', '')}
                  </div>
                ))}
              </div>
            </div>
          }
        />

        <Route
          path="/notes/:id"
          element={
            <Notes
              notes={notes}
              setNotes={setNotes}
              activeNoteId={activeNoteId}
              setActiveNoteId={setActiveNoteId}
            />
          }
        />
      </Routes>
    </div>
  );
}
