import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

function Notes({ notes, setNotes, activeNoteId }) {
  const { id } = useParams();
  const noteId = Number(id) || activeNoteId;
  const note = notes.find((n) => n.id === noteId);

  const [text, setText] = useState(note ? note.content : '');
  const [title, setTitle] = useState(note ? note.title : '# Untitled');

  useEffect(() => {
    if (!note) return;
    setText(note.content);
    setTitle(note.title);
  }, [note]);

  useEffect(() => {
    if (!note) return;

    const timeout = setTimeout(() => {
      const updatedNotes = notes.map((n) =>
        n.id === noteId ? { ...n, content: text, title } : n
      );
      setNotes(updatedNotes);
      localStorage.setItem('notes', JSON.stringify(updatedNotes));
    }, 300);

    return () => clearTimeout(timeout);
  }, [text, title]);

  if (!note) return <Link to="/">Заметка не найдена</Link>;

  return (
    <div className="notes-container">
      <div className="editor-column">
        <input
          className="note-title"
          value={title.replace('# ', '')}
          onChange={(e) => setTitle('# ' + e.target.value)}
        />
        <textarea
          className="note-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <div className="preview-column">
        <ReactMarkdown>{text}</ReactMarkdown>
      </div>
    </div>
  );
}

export default Notes;
