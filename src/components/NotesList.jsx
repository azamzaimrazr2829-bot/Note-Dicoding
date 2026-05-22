import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, searchKeyword = '', dataTestId = 'notes-list' }) {
  const hasNotes = notes && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p className="notes-list__empty-message" data-testid={`${dataTestId}-empty`}>
          Tidak ada catatan
        </p>
      </div>
    );
  }

  const getGroupKey = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  };

  const groupedNotes = notes.reduce((groups, note) => {
    const groupKey = getGroupKey(note.createdAt);
    if (!groups[groupKey]) {
      groups[groupKey] = [];
    }
    groups[groupKey].push(note);
    return groups;
  }, {});

  return (
    <div data-testid={dataTestId} style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      {Object.entries(groupedNotes).map(([groupKey, groupNotes]) => (
        <section 
          key={groupKey} 
          className="notes-group" 
          data-testid={`${groupKey}-group`}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '1.5rem',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
          }}
        >
          {/* Header Grup yang Lebih Modern */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            borderBottom: '2px solid rgba(255, 255, 255, 0.1)',
            paddingBottom: '0.75rem',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{ 
              color: '#3498db', 
              margin: 0, 
              fontSize: '1.4rem', 
              fontWeight: '600',
              letterSpacing: '0.5px'
            }}>
              📅 {groupKey}
            </h3>
            <span 
              data-testid={`${groupKey}-group-count`} 
              style={{ 
                background: 'rgba(52, 152, 219, 0.2)', 
                color: '#3498db',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: 'bold'
              }}
            >
              {groupNotes.length} Catatan
            </span>
          </div>

          <div className="notes-list">
            {groupNotes.map((note) => (
              <NoteItem
                key={note.id}
                id={note.id}
                title={note.title}
                body={note.body}
                createdAt={note.createdAt}
                archived={note.archived}
                onDelete={onDelete}
                onArchive={onArchive}
                searchKeyword={searchKeyword}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default NotesList;