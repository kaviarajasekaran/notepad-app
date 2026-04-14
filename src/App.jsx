import { useState } from 'react'

export default function App() {
  const [notes, setNotes]   = useState([])
  const [input, setInput]   = useState('')

  const addNote    = () => { if (input.trim()) { setNotes([...notes, input]); setInput('') } }
  const deleteNote = (i)  => setNotes(notes.filter((_, idx) => idx !== i))

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>📝 Notepad</h1>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addNote()}
          placeholder="Type a note and press Enter..."
          style={{ flex: 1, padding: '8px 12px', fontSize: 16 }}
        />
        <button onClick={addNote} style={{ padding: '8px 16px' }}>Add</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, marginTop: 20 }}>
        {notes.map((note, i) => (
          <li key={i} style={{ display: 'flex', justifyContent: 'space-between',
                               padding: '10px 12px', marginBottom: 8,
                               border: '1px solid #ddd', borderRadius: 6 }}>
            {note}
            <button onClick={() => deleteNote(i)} style={{ background: 'none',
              border: 'none', color: 'red', cursor: 'pointer', fontSize: 18 }}>×</button>
          </li>
        ))}
      </ul>
    </div>
  )
}