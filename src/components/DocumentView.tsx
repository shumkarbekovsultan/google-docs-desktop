import { useEffect, useRef, useState } from "react";
import { Document } from "../types";
import { open } from "@tauri-apps/api/shell";

interface DocumentViewProps {
  document: Document | null;
}

export default function DocumentView({ document }: DocumentViewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    setHasError(false);
    if (iframeRef.current && document) {
      const iframe = iframeRef.current;
      const handleLoad = () => {
        setHasError(false);
      };
      const handleError = () => {
        setHasError(true);
      };

      iframe.addEventListener("load", handleLoad);
      iframe.addEventListener("error", handleError);

      return () => {
        iframe.removeEventListener("load", handleLoad);
        iframe.removeEventListener("error", handleError);
      };
    }
  }, [document]);

  if (!document) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">📄</div>
        <div className="empty-state-title">Выберите документ</div>
        <div className="empty-state-description">
          Выберите документ из списка слева, чтобы начать работу
        </div>
      </div>
    );
  }

  if (!isOnline) {
    return (
      <div className="error-state">
        <div className="error-state-icon">⚠️</div>
        <div className="error-state-title">Нет подключения к интернету</div>
        <div className="error-state-description">
          Проверьте подключение к интернету и попробуйте снова
        </div>
      </div>
    );
  }

  const handleOpenInBrowser = async () => {
    if (document) {
      try {
        await open(document.url);
      } catch (error) {
        console.error("Error opening URL:", error);
      }
    }
  };

  if (hasError) {
    return (
      <div className="error-state">
        <div className="error-state-icon">❌</div>
        <div className="error-state-title">Ошибка загрузки документа</div>
        <div className="error-state-description">
          Не удалось загрузить документ. Проверьте URL и попробуйте снова.
        </div>
        {document && (
          <button
            className="button button-primary"
            onClick={handleOpenInBrowser}
            style={{ marginTop: "16px" }}
          >
            Открыть в браузере
          </button>
        )}
      </div>
    );
  }

  // Преобразуем URL Google Docs для встраивания
  // Используем режим редактирования, если URL содержит /edit, иначе используем /preview
  const getEmbedUrl = (url: string): string => {
    // Если URL уже содержит /preview, используем его
    if (url.includes("/preview")) {
      return url;
    }
    // Если URL содержит /edit, заменяем на /edit для возможности редактирования
    if (url.includes("/edit")) {
      return url;
    }
    // Если URL содержит только ID документа, добавляем /edit
    const docIdMatch = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
    if (docIdMatch) {
      return `https://docs.google.com/document/d/${docIdMatch[1]}/edit`;
    }
    return url;
  };

  const embedUrl = getEmbedUrl(document.url);

  return (
    <div className="main-content">
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <iframe
          ref={iframeRef}
          className="document-view"
          src={embedUrl}
          title={document.title}
          allow="clipboard-read; clipboard-write; clipboard-write"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-top-navigation allow-modals"
          allowFullScreen
        />
        <div
          style={{
            position: "absolute",
            top: "8px",
            right: "8px",
            zIndex: 10,
          }}
        >
          <button
            className="button button-secondary"
            onClick={handleOpenInBrowser}
            title="Открыть в браузере"
            style={{
              padding: "6px 12px",
              fontSize: "12px",
              opacity: 0.8,
            }}
          >
            🌐
          </button>
        </div>
      </div>
    </div>
  );
}
