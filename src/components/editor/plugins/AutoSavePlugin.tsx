import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";
import { useEditorStore } from "@/store/useEditorStore";

const STORAGE_KEY = "lexical-editor-state";

export default function AutoSavePlugin() {
  const [editor] = useLexicalComposerContext();
  const setLastSavedAt = useEditorStore((state) => state.setLastSavedAt);

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState, dirtyElements, dirtyLeaves }) => {
      // Don't save if no changes
      if (dirtyElements.size === 0 && dirtyLeaves.size === 0) return;

      const serializedState = JSON.stringify(editorState);
      localStorage.setItem(STORAGE_KEY, serializedState);
      setLastSavedAt(new Date());
    });
  }, [editor, setLastSavedAt]);

  // Load initial state
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      const initialEditorState = editor.parseEditorState(savedState);
      editor.setEditorState(initialEditorState);
    }
  }, [editor]);

  return null;
}
