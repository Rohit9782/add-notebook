import React, { useContext } from "react";
import noteContext from "../context/notes/noteContext";

const Noteitem = (props) => {
  const { deleteNote } = useContext(noteContext);
  const { note, updateNote, showAlert } = props;

  return (
    <div className="col-md-4 my-2">
      <div className="card shadow-sm">
        <div className="card-body">

          <div className="d-flex justify-content-between">
            <h5 className="card-title">{note.title}</h5>

            <div>
              {/* DELETE BUTTON */}
              <i
                className="far fa-trash-alt mx-2 text-danger"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  deleteNote(note._id);
                  showAlert("Deleted Successfully", "warning");
                }}
              ></i>

              {/* EDIT BUTTON */}
              <i
                className="far fa-edit mx-2 text-success"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  updateNote(note);
                }}
              ></i>
            </div>
          </div>

          <p className="card-text">{note.description}</p>
          <span className="badge bg-primary">{note.tag}</span>
        </div>
      </div>
    </div>
  );
};

export default Noteitem;
