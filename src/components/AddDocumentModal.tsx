import { useState } from "react";

interface AddDocumentModalProps {
  onClose: () => void;
  onAdd: (title: string, url: string) => void;
}

export default function AddDocumentModal({
  onClose,
  onAdd,
}: AddDocumentModalProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");

  const validateGoogleDocsUrl = (url: string): boolean => {
    const trimmedUrl = url.trim();
    if (!trimmedUrl) return false;
    
    // Проверяем, что это URL Google Docs
    const googleDocsPattern = /^https?:\/\/(docs\.google\.com\/document\/d\/[a-zA-Z0-9-_]+|.*docs\.google\.com.*\/document)/i;
    return googleDocsPattern.test(trimmedUrl);
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newUrl = e.target.value;
    setUrl(newUrl);
    
    if (newUrl.trim() && !validateGoogleDocsUrl(newUrl)) {
      setUrlError("Пожалуйста, введите корректный URL Google Docs");
    } else {
      setUrlError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() && url.trim() && validateGoogleDocsUrl(url)) {
      onAdd(title.trim(), url.trim());
      setTitle("");
      setUrl("");
      setUrlError("");
    } else if (!validateGoogleDocsUrl(url)) {
      setUrlError("Пожалуйста, введите корректный URL Google Docs");
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">Добавить документ</div>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Название документа</label>
              <input
                className="form-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Например: Отчет за январь"
                autoFocus
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">URL Google Docs</label>
              <input
                className={`form-input ${urlError ? "error" : ""}`}
                type="url"
                value={url}
                onChange={handleUrlChange}
                placeholder="https://docs.google.com/document/d/..."
                required
              />
              {urlError && (
                <div style={{ color: "#ea4335", fontSize: "12px", marginTop: "4px" }}>
                  {urlError}
                </div>
              )}
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="button button-secondary"
              onClick={onClose}
            >
              Отмена
            </button>
            <button type="submit" className="button button-primary">
              Добавить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
