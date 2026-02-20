import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { TRANSFORMERS } from "@lexical/markdown";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";

import { EditorNodes } from "./nodes";
import { EditorTheme } from "@/theme/EditorTheme";
import Placeholder from "./ui/Placeholder";
import AutoSavePlugin from "./plugins/AutoSavePlugin";
import ToolbarPlugin from "./plugins/ToolbarPlugin";
import MathPlugin from "./plugins/MathPlugin";
import MathModal from "./ui/MathModal";
import TableModal from "./ui/TableModal";

import { useEditorStore } from "@/store/useEditorStore";

function onError(error: Error) {
  console.error(error);
}

export default function Editor() {
  const initialConfig = {
    namespace: "MyEditor",
    theme: EditorTheme,
    onError,
    nodes: EditorNodes,
  };

  const { isMathModalOpen, isTableModalOpen } = useEditorStore();

  return (
    <div className="relative flex flex-col w-full h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <LexicalComposer initialConfig={initialConfig}>
        <ToolbarPlugin />
        <div className="relative flex-1 overflow-auto">
          <RichTextPlugin
            contentEditable={
              <ContentEditable className="editor-input h-full min-h-[500px] outline-none p-4" />
            }
            placeholder={<Placeholder />}
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <AutoFocusPlugin />
          <ListPlugin />
          <LinkPlugin />
          <TablePlugin />
          <MarkdownShortcutPlugin transformers={TRANSFORMERS} />
          <AutoSavePlugin />
          <MathPlugin />
        </div>
        {isMathModalOpen && <MathModal />}
        {isTableModalOpen && <TableModal />}
      </LexicalComposer>
    </div>
  );
}
