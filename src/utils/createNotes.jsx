import Note from "../components/Note.jsx";

function createNotes(notes, handleDelete)
{
    return (
        <div className="notes-body">
            {notes.map((note,index) => (
                <Note
                key={index}
                id={note.id}
                title={note.title}
                content={note.content}
                onDelete={handleDelete}
                />
            ))}
        </div>
    );
}

export default createNotes;