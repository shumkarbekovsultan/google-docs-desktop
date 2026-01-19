import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import DocumentView from "./components/DocumentView";
import AddDocumentModal from "./components/AddDocumentModal";
import { Document } from "./types";
import { loadDocuments, saveDocuments } from "./utils/storage";

function App() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [activeDocumentId, setActiveDocumentId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDocumentId, setEditingDocumentId] = useState<string | null>(null);

  useEffect(() => {
    const loadedDocuments = loadDocuments();
    setDocuments(loadedDocuments);
  }, []);

  useEffect(() => {
    saveDocuments(documents);
  }, [documents]);

  const handleAddDocument = (title: string, url: string) => {
    const newDocument: Document = {
      id: Date.now().toString(),
      title,
      url,
    };
    setDocuments([...documents, newDocument]);
    setShowAddModal(false);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments(documents.filter((doc) => doc.id !== id));
    if (activeDocumentId === id) {
      setActiveDocumentId(null);
    }
  };

  const handleEditDocument = (id: string, newTitle: string) => {
    setDocuments(
      documents.map((doc) =>
        doc.id === id ? { ...doc, title: newTitle } : doc
      )
    );
    setEditingDocumentId(null);
  };

  const handleSelectDocument = (id: string) => {
    setActiveDocumentId(id);
  };

  const activeDocument = documents.find((doc) => doc.id === activeDocumentId);

  return (
    <div className="app-container">
      <Sidebar
        documents={documents}
        activeDocumentId={activeDocumentId}
        onSelectDocument={handleSelectDocument}
        onAddDocument={() => setShowAddModal(true)}
        onDeleteDocument={handleDeleteDocument}
        onEditDocument={handleEditDocument}
        editingDocumentId={editingDocumentId}
        onStartEdit={setEditingDocumentId}
      />
      <DocumentView document={activeDocument || null} />
      {showAddModal && (
        <AddDocumentModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddDocument}
        />
      )}
    </div>
  );
}

export default App;
