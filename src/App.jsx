import { useEffect, useState } from "react";
import axios from "axios";
import Header from "./components/Header";
import CreateArea from "./components/NoteForm";
import addNote from "./utils/addNote"
import createNotes from "./utils/createNotes";
import deleteNote from "./utils/deleteNote";
import Footer from "./components/Footer";

function App()
{
    const [notes, setNotes] = useState([]);
    function handleAdd(newNote) {addNote(newNote, setNotes);}
    function handleDelete(id) {deleteNote(id, setNotes);}

    useEffect(() => {
        const fetchNotes = async () => {
            try {
              const response = await axios.get("/api/notes");
              setNotes(response.data);
            } catch (err) {
              console.error(err);
            }
        }
        fetchNotes();
    },[]);

    return (
      <div>
        <Header />
        <main>
            <CreateArea addNote={handleAdd} />
            {createNotes(notes, handleDelete)}
        </main>
        <Footer />
      </div>
    );
}

export default App;