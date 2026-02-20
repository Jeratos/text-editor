import { create } from 'zustand';

interface EditorState {
  isMathModalOpen: boolean;
  isTableModalOpen: boolean;
  editingMathNodeKey: string | null;
  activeEditorState: string | null; // Serialized state for debugging/display
  lastSavedAt: Date | null;
  
  // Actions
  setMathModalOpen: (isOpen: boolean, nodeKey?: string | null) => void;
  setTableModalOpen: (isOpen: boolean) => void;
  setLastSavedAt: (date: Date) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  isMathModalOpen: false,
  isTableModalOpen: false,
  editingMathNodeKey: null,
  activeEditorState: null,
  lastSavedAt: null,

  setMathModalOpen: (isOpen, nodeKey = null) => set({ isMathModalOpen: isOpen, editingMathNodeKey: nodeKey }),
  setTableModalOpen: (isOpen) => set({ isTableModalOpen: isOpen }),
  setLastSavedAt: (date) => set({ lastSavedAt: date }),
}));
