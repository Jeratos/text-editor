import { DecoratorNode, NodeKey, SerializedLexicalNode, Spread } from 'lexical';
import { ReactNode, useEffect, useRef, useState } from 'react';
import katex from 'katex';
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { useLexicalNodeSelection } from '@lexical/react/useLexicalNodeSelection';
import { mergeRegister } from '@lexical/utils';
import {
  $getNodeByKey,
  $getSelection,
  $isNodeSelection,
  CLICK_COMMAND,
  COMMAND_PRIORITY_LOW,
} from 'lexical';

export type SerializedMathNode = Spread<
  {
    equation: string;
    inline: boolean;
  },
  SerializedLexicalNode
>;

import { useEditorStore } from "@/store/useEditorStore";

function MathComponent({
  equation,
  inline,
  nodeKey,
}: {
  equation: string;
  inline: boolean;
  nodeKey: NodeKey;
}) {
  const [editor] = useLexicalComposerContext();
  const [isSelected, setSelected, clearSelection] = useLexicalNodeSelection(nodeKey);
  const mathRef = useRef<HTMLSpanElement>(null);
  const setMathModalOpen = useEditorStore((state) => state.setMathModalOpen);

  useEffect(() => {
    if (mathRef.current) {
      katex.render(equation, mathRef.current, {
        displayMode: !inline,
        throwOnError: false,
      });
    }
  }, [equation, inline]);

  return (
    <span
      ref={mathRef}
      className={`${isSelected ? 'ring-2 ring-blue-500 rounded-sm' : ''} ${inline ? 'inline-block mx-1' : 'block text-center my-4'} cursor-pointer select-none`}
      onClick={(event) => {
        if (event.shiftKey) {
          setSelected(!isSelected);
        } else {
          clearSelection();
          setSelected(true);
        }
        event.stopPropagation();
      }}
      onDoubleClick={(event) => {
        setMathModalOpen(true, nodeKey);
        event.stopPropagation();
      }}
    />
  );
}

export class MathNode extends DecoratorNode<ReactNode> {
  __equation: string;
  __inline: boolean;

  static getType(): string {
    return 'math';
  }

  static clone(node: MathNode): MathNode {
    return new MathNode(node.__equation, node.__inline, node.__key);
  }

  static importJSON(serializedNode: SerializedMathNode): MathNode {
    const node = $createMathNode(serializedNode.equation, serializedNode.inline);
    return node;
  }

  exportJSON(): SerializedMathNode {
    return {
      equation: this.__equation,
      inline: this.__inline,
      type: 'math',
      version: 1,
    };
  }

  constructor(equation: string, inline: boolean, key?: NodeKey) {
    super(key);
    this.__equation = equation;
    this.__inline = inline;
  }

  createDOM(): HTMLElement {
    const element = document.createElement(this.__inline ? 'span' : 'div');
    element.className = 'math-node-wrapper';
    return element;
  }

  updateDOM(): boolean {
    return false;
  }

  getEquation(): string {
    return this.__equation;
  }

  setEquation(equation: string): void {
    const writable = this.getWritable();
    writable.__equation = equation;
  }

  setInline(inline: boolean): void {
    const writable = this.getWritable();
    writable.__inline = inline;
  }

  decorate(): ReactNode {
    return (
      <MathComponent
        equation={this.__equation}
        inline={this.__inline}
        nodeKey={this.__key}
      />
    );
  }
}

export function $createMathNode(equation: string, inline: boolean): MathNode {
  return new MathNode(equation, inline);
}

export function $isMathNode(node: any): node is MathNode {
  return node instanceof MathNode;
}
