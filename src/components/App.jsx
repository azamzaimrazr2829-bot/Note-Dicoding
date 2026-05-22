import React from 'react';
import { getInitialData } from '../utils';
import NoteInput from './NoteInput';
import NotesList from './NotesList';

class App extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      // [Basic] Mengambil data awal dari fungsi getInitialData()
      notes: getInitialData(),
      // [Skilled] State untuk menyimpan kata kunci pencarian
      searchKeyword: '',
    };

    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onDeleteHandler = this.onDeleteHandler.bind(this);
    this.onArchiveHandler = this.onArchiveHandler.bind(this);
    this.onSearchHandler = this.onSearchHandler.bind(this);
  }

  onAddNoteHandler({ title, body }) {
    // [Basic & Advanced] Menambah catatan baru. Secara default aktif (archived: false)
    const newNote = {
      id: +new Date(),
      title,
      body,
      createdAt: new Date().toISOString(),
      archived: false,
    };

    this.setState((prevState) => {
      return {
        notes: [...prevState.notes, newNote]
      };
    });
  }

  onDeleteHandler(id) {
    // [Basic] Menghapus catatan berdasarkan id menggunakan array.filter
    this.setState((prevState) => {
      return {
        notes: prevState.notes.filter((note) => note.id !== id)
      };
    });
  }

  onArchiveHandler(id) {
    // [Advanced] Toggle status arsip (archived) menggunakan array.map
    this.setState((prevState) => {
      return {
        notes: prevState.notes.map((note) => 
          note.id === id ? { ...note, archived: !note.archived } : note
        )
      };
    });
  }

  onSearchHandler(event) {
    // [Skilled] Menyimpan kata kunci pencarian dari input ke dalam state
    this.setState({
      searchKeyword: event.target.value,
    });
  }

  render() {
    const { notes, searchKeyword } = this.state;

    // [Skilled] Filter catatan berdasarkan searchKeyword secara case-insensitive
    const filteredNotes = notes.filter((note) =>
      note.title.toLowerCase().includes(searchKeyword.toLowerCase())
    );

    // [Advanced] Memisahkan catatan aktif dan arsip, lalu mengurutkannya berdasarkan tanggal terbaru
    const activeNotes = filteredNotes
      .filter((note) => !note.archived)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const archivedNotes = filteredNotes
      .filter((note) => note.archived)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return (
      <div className="note-app" data-testid="note-app">
        <div className="note-app__header" data-testid="note-app-header">
          <h1>Notes</h1>
          {/* [Skilled] Input pencarian langsung dipasang di sini dengan atribut data-testid yang sesuai */}
          <div className="note-search" data-testid="note-search">
            <input
              type="text"
              placeholder="Cari catatan..."
              value={searchKeyword}
              onChange={this.onSearchHandler}
              data-testid="note-search-input"
            />
          </div>
        </div>
        <div className="note-app__body" data-testid="note-app-body">
          <NoteInput addNote={this.onAddNoteHandler} />
          
          <section
            aria-labelledby="active-notes-title"
            data-testid="active-notes-section"
          >
            <h2 id="active-notes-title">Catatan Aktif</h2>
            <NotesList
              notes={activeNotes}
              onDelete={this.onDeleteHandler}
              onArchive={this.onArchiveHandler}
              dataTestId="active-notes-list"
            />
          </section>
          
          <section
            aria-labelledby="archived-notes-title"
            data-testid="archived-notes-section"
          >
            <h2 id="archived-notes-title">Arsip</h2>
            <NotesList
              notes={archivedNotes}
              onDelete={this.onDeleteHandler}
              onArchive={this.onArchiveHandler}
              dataTestId="archived-notes-list"
            />
          </section>
        </div>
      </div>
    );
  }
}

export default App;