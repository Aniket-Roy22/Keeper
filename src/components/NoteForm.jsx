import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { Fab } from "@mui/material";
import { Zoom } from "@mui/material";

function CreateArea(props)
{
    const [newInput, setNewInput] = useState({title: "", content: ""});
    const [isExpanded, setExpanded] = useState(false);

    function handleChange(e)
    {
        const {name, value} = e.target;
        setNewInput((prev) => ({
            ...prev,
            [name]: value
        }));
    };
    function handleSubmit(e)
    {
        props.addNote(newInput);
        setNewInput({
            title: "",
            content: "",
        });
        e.preventDefault();
    }
    function handleExpansion() {setExpanded(true);}
    
    return (
      <div>
        <form>
          {isExpanded && (
            <input
              name="title"
              placeholder="Title"
              value={newInput.title}
              onChange={handleChange}
            />
          )}
          <textarea
            name="content"
            placeholder="Take a note..."
            value={newInput.content}
            onChange={handleChange}
            onClick={handleExpansion}
            rows={isExpanded ? "3" : "1"}
          />
          <Zoom in={isExpanded}>
            <Fab onClick={handleSubmit} className="add-btn">
              <AddIcon />
            </Fab>
          </Zoom>
        </form>
      </div>
    );
}

export default CreateArea;