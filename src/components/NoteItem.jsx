import React from 'react';
import { showFormattedDate } from '../utils';

function NoteItem({ id, title, body, createdAt, archived, onDelete, onArchive }) {
  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        {/* [Basic] Menampilkan judul catatan asli */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {title}
        </h3>
        
        {/* [Basic] Menggunakan util showFormattedDate untuk menampilkan tanggal yang terformat */}
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(createdAt)}
        </p>
        
        {/* [Basic] Menampilkan isi catatan */}
        <p className="note-item__body" data-testid="note-item-body">
          {body}
        </p>
      </div>
      
      <div className="note-item__action" data-testid="note-item-action">
        {/* [Basic] Tombol hapus catatan dengan memanggil onDelete membawa id */}
        <button
          className="note-item__delete-button"
          type="button"
          onClick={() => onDelete(id)}
          data-testid="note-item-delete-button"
        >
          Delete
        </button>

        {/* [Advanced] Tombol arsip / pindahkan secara dinamis sesuai status archived */}
        <button
          className="note-item__archive-button"
          type="button"
          onClick={() => onArchive(id)}
          data-testid="note-item-archive-button"
        >
          {archived ? 'Pindahkan' : 'Arsipkan'}
        </button>
      </div>
    </div>
  );
}

export default NoteItem;