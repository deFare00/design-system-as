"use client";

import manifest from "@ttdk-design-system/library-react/manifest";

const TTDK_EXTRA_LIB = `
declare module "react" {
  export = React;
  export as namespace React;
}

declare module "*.css" {}
declare module "./styles.css" {}
declare module "/styles.css" {}

declare module "@ttdk-design-system/library-react" {
  import * as React from "react";
  const content: any;
  export default content;
  export = content;
}

declare module "@ttdk-design-system/library-react/web/*" {
  import * as React from "react";
  const Component: React.FC<any>;
  export default Component;
  export = Component;
}

declare module "@ttdk-design-system/library-react/webview/*" {
  import * as React from "react";
  const Component: React.FC<any>;
  export default Component;
  export = Component;
}
`;

let registered = false;

interface ManifestProp {
  name: string;
  type?: string;
  default?: string | null;
  description?: string;
}

interface ManifestComp {
  subpath?: string;
  description?: string;
  props?: Record<string, ManifestProp>;
  subInterfaces?: Record<string, Record<string, ManifestProp>>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function setupMonacoTtdk(monaco: any) {
  if (!monaco || registered) return;
  registered = true;

  if (typeof window !== "undefined" && !(window as unknown as { MonacoEnvironment?: unknown }).MonacoEnvironment) {
    (window as unknown as { MonacoEnvironment: unknown }).MonacoEnvironment = {
      getWorker() {
        const workerSrc = `
          function resolveMethod(name, args) {
            if (!name) return undefined;
            if (name.indexOf('UnicodeHighlight') !== -1 || name.indexOf('unicodeHighlight') !== -1) {
              return { ranges: [], hasMore: false, ambiguousCharacterCount: 0, invisibleCharacterCount: 0, nonBasicAsciiCharacterCount: 0 };
            }
            if (name.indexOf('SectionHeaders') !== -1 || name.indexOf('Links') !== -1 || name.indexOf('Colors') !== -1) return [];
            if (name.indexOf('InlayHint') !== -1 || name.indexOf('Diagnostic') !== -1 || name.indexOf('Formatting') !== -1 || name.indexOf('CodeFixes') !== -1) return [];
            if (name.indexOf('Completion') !== -1 || name.indexOf('Suggest') !== -1) {
              if (name.indexOf('textualSuggest') !== -1) return { words: [], duration: 0 };
              return undefined;
            }
            if (name.indexOf('RenameInfo') !== -1) return { canRename: false };
            return undefined;
          }
          self.onmessage = function(e) {
            var msg = e.data;
            if (msg && typeof msg === 'object' && msg.req !== undefined) {
              var m = msg.method || '';
              var args = msg.args || [];
              var res = m === '$fmr' ? resolveMethod((args && args[0]) || '', (args && args[1]) || []) : resolveMethod(m, args);
              self.postMessage({ vsWorker: msg.vsWorker, seq: msg.req, res: res, err: null, type: 1 });
            }
          };
          self.postMessage({ type: 'vscode-worker-ready' });
        `;
        const blob = new Blob([workerSrc], { type: "application/javascript" });
        return new Worker(URL.createObjectURL(blob));
      },
    };
  }

  const tsLang = monaco.languages?.typescript || monaco.typescript;
  if (tsLang?.typescriptDefaults) {
    tsLang.typescriptDefaults.setCompilerOptions({
      target: tsLang.ScriptTarget?.ES2020 ?? 7,
      allowNonTsExtensions: true,
      moduleResolution: tsLang.ModuleResolutionKind?.NodeJs ?? 2,
      module: tsLang.ModuleKind?.CommonJS ?? 1,
      noEmit: true,
      jsx: tsLang.JsxEmit?.React ?? 2,
      reactNamespace: "React",
      allowJs: true,
      typeRoots: ["node_modules/@types"],
    });
    tsLang.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: false,
    });
    tsLang.typescriptDefaults.addExtraLib(
      TTDK_EXTRA_LIB,
      "file:///node_modules/@ttdk-design-system/library-react/index.d.ts"
    );
  }

  monaco.languages?.registerCompletionItemProvider("typescript", {
    triggerCharacters: [" ", "=", '"', "'", "<", "{", ",", "/", "@"],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    provideCompletionItems: (model: any, position: any) => {
      const lineBefore = model.getValueInRange({
        startLineNumber: position.lineNumber,
        startColumn: 1,
        endLineNumber: position.lineNumber,
        endColumn: position.column,
      });
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const suggestions: any[] = [];
      const components = ((manifest as unknown as { components?: Record<string, ManifestComp> }).components || {});

      if (/import\s*\{[^}]*$/.test(lineBefore)) {
        for (const name of Object.keys(components)) {
          suggestions.push({
            label: name,
            kind: monaco.languages.CompletionItemKind.Module,
            insertText: name,
            detail: `TTDK ${name}`,
            documentation: components[name]?.description,
            range,
          });
        }
        return { suggestions };
      }

      if (/from\s*["']@ttdk-design-system\/library-react\/?([^"']*)$/.test(lineBefore)) {
        for (const name of Object.keys(components)) {
          const subpath = components[name]?.subpath || name.toLowerCase();
          suggestions.push({
            label: `@ttdk-design-system/library-react/${subpath}`,
            kind: monaco.languages.CompletionItemKind.Folder,
            insertText: `@ttdk-design-system/library-react/${subpath}`,
            detail: `Subpath import for ${name}`,
            range,
          });
        }
        return { suggestions };
      }

      if (/<[A-Z]?$/.test(lineBefore)) {
        for (const name of Object.keys(components)) {
          suggestions.push({
            label: name,
            kind: monaco.languages.CompletionItemKind.Class,
            insertText: name,
            detail: `TTDK Component <${name} />`,
            documentation: components[name]?.description,
            range,
          });
        }
        return { suggestions };
      }

      for (const name of Object.keys(components)) {
        const comp = components[name];
        if (new RegExp(`<${name}\\s[^>]*$`).test(lineBefore)) {
          const attrMatch = lineBefore.match(/([a-zA-Z0-9]+)=["']?([^"']*)$/);
          if (attrMatch) {
            const propName = attrMatch[1];
            const propDef = comp.props?.[propName];
            if (propDef?.type && propDef.type.includes("'")) {
              const literals = propDef.type.match(/'([^']+)'/g);
              if (literals) {
                for (const raw of literals) {
                  const clean = raw.replace(/'/g, "");
                  suggestions.push({
                    label: clean,
                    kind: monaco.languages.CompletionItemKind.EnumMember,
                    insertText: clean,
                    detail: `${name} ${propName} "${clean}"`,
                    range,
                  });
                }
                return { suggestions };
              }
            }
          }

          const propMap =
            comp.props && Object.keys(comp.props).length > 0
              ? comp.props
              : comp.subInterfaces?.[`${name}Props`] ||
                Object.values(comp.subInterfaces || {})[0];

          if (propMap) {
            for (const prop of Object.values(propMap)) {
              const isStr = prop.type?.includes("string") || prop.type?.includes("'");
              const isFn = prop.name.startsWith("on") || prop.type?.includes("=>");
              const isBool = prop.type?.includes("boolean");
              let snippet = `${prop.name}="$1"`;
              if (isFn) snippet = `${prop.name}={(val) => $1}`;
              else if (isBool) snippet = prop.name;
              else if (!isStr) snippet = `${prop.name}={$1}`;

              suggestions.push({
                label: prop.name,
                kind: monaco.languages.CompletionItemKind.Property,
                insertText: snippet,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                detail: `${prop.type?.replace(/[\r\n\t]+/g, " ") || "any"}${prop.default ? ` (default: ${prop.default})` : ""}`,
                documentation: prop.description,
                range,
              });
            }
          }
          break;
        }
      }

      return { suggestions };
    },
  });
}
