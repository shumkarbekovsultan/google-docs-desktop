import { Document } from "../types";

const STORAGE_KEY = "google-docs-desktop-documents";

export const loadDocuments = (): Document[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Error loading documents:", error);
  }
  return [];
};

export const saveDocuments = (documents: Document[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
  } catch (error) {
    console.error("Error saving documents:", error);
  }
};
