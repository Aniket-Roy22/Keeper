import axios from "axios"

async function addNote(newNote, setNotes)
{
    if (newNote.title != "")
    {
        try
        {
            const res = await axios.post("/api/notes/add", newNote);
            setNotes((prevNotes) => {
                return [...prevNotes, res.data];
            });
        }
        catch (err)
        {
            console.error(err);
        }
    }
    else
    {
        console.log("Title cannot be empty!");
    }
}

export default addNote;