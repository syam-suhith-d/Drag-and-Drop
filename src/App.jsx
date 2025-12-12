import React from "react";
import FileDropZone from "./FileDropZone";

function App() {
    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h1>Drag & Drop File Upload</h1>
<FileDropZone
  accept={{
    "application/pdf": [".pdf"],
    "application/x-pdf": [".pdf"],
  }}
  label="PDF Files"
/>

            <FileDropZone
                accept={{ "image/jpeg": [".jpeg", ".jpg"], "image/png": [".png"] }}
                label="Image Files"
            />
            <FileDropZone
                accept={{
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
                    "application/msword": [".doc"],
                }}
                label="Word Files"
            />      
        </div>
    );
}

export default App;
