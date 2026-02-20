import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { useEffect } from "react";
import {
  COMMAND_PRIORITY_EDITOR,
  createCommand,
  LexicalCommand,
} from "lexical";
import { $createMathNode, MathNode } from "../nodes/MathNode";
import { $insertNodes } from "lexical";
import { useEditorStore } from "@/store/useEditorStore";

export const INSERT_MATH_COMMAND: LexicalCommand<{ equation: string; inline: boolean }> =
  createCommand("INSERT_MATH_COMMAND");

export default function MathPlugin() {
  const [editor] = useLexicalComposerContext();
  const setMathModalOpen = useEditorStore((state) => state.setMathModalOpen);

  useEffect(() => {
    if (!editor.hasNodes([MathNode])) {
      throw new Error("MathPlugin: MathNode not registered on editor");
    }

    return editor.registerCommand(
      INSERT_MATH_COMMAND,
      (payload) => {
        const mathNode = $createMathNode(payload.equation, payload.inline);
        $insertNodes([mathNode]);
        return true;
      },
      COMMAND_PRIORITY_EDITOR
    );
  }, [editor]);

  return null;
}
