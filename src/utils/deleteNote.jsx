import axios from "axios";

async function deleteNote(id, setNotes)
{
    try
    {
        await axios.delete(`/api/notes/delete/${id}`);
        setNotes((prevNotes) => {
            return prevNotes.filter((noteItem) => {
                return noteItem.id !== id;
          });
        });
    }
    catch (err)
    {
        console.error(err);
    }
}

export default deleteNote;