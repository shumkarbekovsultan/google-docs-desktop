import { useState } from "react";
import { Document } from "../types";

interface SidebarProps {
  documents: Document[];
  activeDocumentId: string | null;
  onSelectDocument: (id: string) => void;
  onAddDocument: () => void;
  onDeleteDocument: (id: string) => void;
  onEditDocument: (id: string, newTitle: string) => void;
  editingDocumentId: string | null;
  onStartEdit: (id: string | null) => void;
}

export default function Sidebar({
  documents,
  activeDocumentId,
  onSelectDocument,
  onAddDocument,
  onDeleteDocument,
  onEditDocument,
  editingDocumentId,
  onStartEdit,
}: SidebarProps) {
  const [editTitle, setEditTitle] = useState("");

  const handleStartEdit = (doc: Document) => {
    setEditTitle(doc.title);
    onStartEdit(doc.id);
  };

  const handleSaveEdit = (id: string) => {
    if (editTitle.trim()) {
      onEditDocument(id, editTitle.trim());
      setEditTitle("");
    }
  };

  const handleCancelEdit = () => {
    setEditTitle("");
    onStartEdit(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "Enter") {
      handleSaveEdit(id);
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-title">Документы</div>
        <button className="add-button" onClick={onAddDocument}>
          + Добавить
        </button>
      </div>
      <div className="documents-list">
        {documents.length === 0 ? (
          <div style={{ padding: "20px", textAlign: "center", color: "#5f6368" }}>
            Нет документов
          </div>
        ) : (
          documents.map((doc) => (
            <div
              key={doc.id}
              className={`document-item ${
                activeDocumentId === doc.id ? "active" : ""
              }`}
              onClick={() => {
                if (editingDocumentId !== doc.id) {
                  onSelectDocument(doc.id);
                }
              }}
            >
              <div className="document-item-content">
                {editingDocumentId === doc.id ? (
                  <input
                    className="editing-input"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onBlur={() => handleSaveEdit(doc.id)}
                    onKeyDown={(e) => handleKeyDown(e, doc.id)}
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <>
                    <div className="document-item-title">{doc.title}</div>
                    <div className="document-item-url">{doc.url}</div>
                  </>
                )}
              </div>
              {editingDocumentId !== doc.id && (
                <div className="document-item-actions">
                  <button
                    className="action-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartEdit(doc);
                    }}
                    title="Редактировать название"
                  >
                    ✏️
                  </button>
                  <button
                    className="action-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteDocument(doc.id);
                    }}
                    title="Удалить"
                  >
                    🗑️
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
