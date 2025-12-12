import React, { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import { Document, Page, pdfjs } from "react-pdf";
import "./FileDropZone.css";

// Use CDN PDF.js worker for reliability
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function FileDropZone({ accept, label }) {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const onDrop = (acceptedFiles) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  };

  const openPreview = (file) => {
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setSelectedFile(file);
    setModalOpen(true);
  };

  const closePreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setSelectedFile(null);
    setModalOpen(false);
  };

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
  });

  return (
    <div className="container">
      <h2 className="title">{label}</h2>

      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? "dropzoneActive" : ""}`}
      >
        <input {...getInputProps()} />
        {isDragActive ? (
          <p className="dropzoneText">Drop files here to upload</p>
        ) : (
          <p className="dropzoneText">
            Drag & drop files here or click to select
          </p>
        )}
      </div>

      <div className="fileListWrapper">
        {files.length === 0 ? (
          <p className="noFiles">No files uploaded yet</p>
        ) : (
          <table className="fileTable">
            <thead>
              <tr>
                <th>File Name</th>
                <th>Type</th>
                <th>Size</th>
              </tr>
            </thead>
            <tbody>
              {files.map((file, i) => (
                <tr
                  key={i}
                  className="fileRow"
                  onClick={() => openPreview(file)}
                  title="Click to preview"
                >
                  <td>{file.name}</td>
                  <td>{file.type || "Unknown"}</td>
                  <td>{(file.size / 1024).toFixed(2)} KB</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modalOpen && selectedFile && (
  <div className="modalOverlay" onClick={closePreview}>
    <div className="modalContent" onClick={(e) => e.stopPropagation()}>
      <button className="closeBtn" onClick={closePreview}>
        &times;
      </button>

      {selectedFile.type.includes("pdf") && previewUrl ? (
        <>
          <Document
            file={previewUrl}
            loading={<p>Loading PDF preview...</p>}
            error={<p>Failed to load PDF preview.</p>}
          >
            <Page pageNumber={1} width={600} />
          </Document>
          <a
            href={previewUrl}
            download={selectedFile.name}
            className="downloadLink"
          >
            Download PDF
          </a>
        </>
      ) : selectedFile.type.startsWith("image/") ? (
        <img
          src={previewUrl}
          alt={selectedFile.name}
          className="previewImage"
        />
      ) : (
        <div className="unsupportedMsg">
          <p>Preview not available for this file type.</p>
          <a
            href={previewUrl}
            download={selectedFile.name}
            className="downloadLink"
          >
            Download File
          </a>
        </div>
      )}
    </div>
  </div>
)}

    </div>
  );
}
