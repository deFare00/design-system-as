"use client";

import React from "react";
import { transform } from "sucrase";
import * as acorn from "acorn";

export class PlaygroundSecurityError extends Error {
  category: string;
  constructor(message: string, category = "syntax") {
    super(message);
    this.name = "PlaygroundSecurityError";
    this.category = category;
  }
}

const SANDBOX_FN_SYM = Symbol("TTDK_PLAYGROUND_SANDBOX_FN");
const SAFE_NATIVE_FN_SYM = Symbol("TTDK_PLAYGROUND_SAFE_NATIVE_FN");
const safeNativeFns = new WeakSet<Function>();
const sandboxFns = new WeakSet<Function>();

function markSafeNative<T extends Function>(fn: T): T {
  try {
    Object.defineProperty(fn, SAFE_NATIVE_FN_SYM, {
      value: true,
      enumerable: false,
      configurable: true,
    });
  } catch {
    safeNativeFns.add(fn);
  }
  return fn;
}

function markSandboxFn<T extends Function>(fn: T): T {
  sandboxFns.add(fn);
  try {
    Object.defineProperty(fn, SANDBOX_FN_SYM, {
      value: true,
      enumerable: false,
      configurable: true,
    });
  } catch {
    // ignore non-extensible functions
  }
  return fn;
}

function isSandboxFn(fn: unknown): boolean {
  return (
    typeof fn === "function" &&
    (sandboxFns.has(fn) || Boolean((fn as unknown as Record<symbol, unknown>)[SANDBOX_FN_SYM]))
  );
}

function isAllowedCallback(fn: unknown): boolean {
  return (
    isSandboxFn(fn) ||
    (typeof fn === "function" &&
      (safeNativeFns.has(fn) || Boolean((fn as unknown as Record<symbol, unknown>)[SAFE_NATIVE_FN_SYM])))
  );
}

const ALLOWED_HTML_TAGS = new Set([
  "div", "span", "p", "h1", "h2", "h3", "h4", "h5", "h6",
  "strong", "em", "b", "i", "u", "s", "small", "mark", "sub", "sup",
  "code", "pre", "kbd", "blockquote", "ul", "ol", "li", "dl", "dt", "dd",
  "br", "hr", "section", "article", "header", "footer", "nav", "main",
  "aside", "figure", "figcaption", "label", "a", "img", "button",
  "input", "textarea", "select", "option", "optgroup", "table", "thead",
  "tbody", "tfoot", "tr", "th", "td", "caption", "colgroup", "col",
  "details", "summary", "time", "address", "abbr",
]);

const BLOCKED_PROPS = new Set([
  "dangerouslySetInnerHTML", "dangerouslysetinnerhtml", "srcDoc", "srcdoc",
  "innerHTML", "outerHTML", "formAction", "formaction", "is",
]);

const ALLOWED_HTML_EVENTS = new Set([
  "onClick", "onDoubleClick", "onChange", "onInput", "onFocus", "onBlur",
  "onKeyDown", "onKeyUp", "onMouseEnter", "onMouseLeave", "onSubmit",
]);

const ALLOWED_HTML_ATTRS = new Set([
  "key", "className", "id", "style", "title", "role", "tabIndex", "dir",
  "lang", "hidden", "disabled", "readOnly", "required", "checked",
  "defaultChecked", "value", "defaultValue", "placeholder", "name", "type",
  "min", "max", "step", "maxLength", "minLength", "rows", "cols", "href",
  "target", "rel", "src", "alt", "width", "height", "loading", "decoding",
  "colSpan", "rowSpan", "scope", "htmlFor", "open", "dateTime",
  "autoComplete", "noValidate", "children",
]);

const URL_ATTRS = new Set(["href", "src", "action", "formAction", "cite", "poster", "xlinkHref"]);

const BANNED_IDENTIFIERS = new Set([
  "window", "document", "globalThis", "self", "top", "parent", "frames",
  "opener", "eval", "Function", "AsyncFunction", "GeneratorFunction",
  "alert", "confirm", "prompt", "fetch", "XMLHttpRequest", "WebSocket",
  "EventSource", "Worker", "SharedWorker", "ServiceWorker", "localStorage",
  "sessionStorage", "indexedDB", "caches", "cookieStore", "navigator",
  "location", "history", "crypto", "Proxy", "Reflect", "process", "global",
  "require", "module", "exports", "setTimeout", "setInterval", "clearTimeout",
  "clearInterval", "setImmediate", "queueMicrotask", "requestAnimationFrame",
  "cancelAnimationFrame", "importScripts", "atob", "btoa", "unescape",
  "escape", "ActiveXObject", "Blob", "FileReader", "MutationObserver",
  "IntersectionObserver", "ResizeObserver", "HTMLElement", "Element", "Node",
  "DOMParser", "ShadowRoot", "CSSStyleSheet", "postMessage", "execScript",
  "arguments",
]);

const BANNED_PROPERTIES = new Set([
  "constructor", "__proto__", "prototype", "__defineGetter__", "__defineSetter__",
  "__lookupGetter__", "__lookupSetter__", "ownerDocument", "defaultView",
  "document", "window", "globalThis", "self", "top", "parent", "frames",
  "opener", "cookie", "localStorage", "sessionStorage", "indexedDB",
  "location", "history", "navigator", "fetch", "XMLHttpRequest", "WebSocket",
  "Function", "eval", "alert", "confirm", "prompt", "postMessage",
  "innerHTML", "outerHTML", "insertAdjacentHTML", "srcdoc", "srcDoc",
  "dangerouslySetInnerHTML", "nativeEvent", "view", "srcElement", "path",
  "composedPath", "callee", "caller", "arguments", "apply", "call", "bind",
  "toSource",
]);

const ALLOWED_AST_TYPES = new Set([
  "Program", "ImportDeclaration", "ImportSpecifier", "ImportDefaultSpecifier",
  "ImportNamespaceSpecifier", "ExportDefaultDeclaration", "ExportNamedDeclaration",
  "ExportSpecifier", "VariableDeclaration", "VariableDeclarator",
  "FunctionDeclaration", "BlockStatement", "ExpressionStatement",
  "ReturnStatement", "IfStatement", "SwitchStatement", "SwitchCase",
  "BreakStatement", "ContinueStatement", "ForStatement", "ForOfStatement",
  "EmptyStatement", "Identifier", "ArrayPattern", "ObjectPattern",
  "Property", "AssignmentPattern", "RestElement", "Literal",
  "TemplateLiteral", "TemplateElement", "ArrayExpression", "ObjectExpression",
  "SpreadElement", "ArrowFunctionExpression", "FunctionExpression",
  "CallExpression", "ChainExpression", "MemberExpression", "BinaryExpression",
  "LogicalExpression", "UnaryExpression", "UpdateExpression",
  "ConditionalExpression", "AssignmentExpression", "NewExpression",
]);

const ALLOWED_UNARY = new Set(["!", "-", "+", "typeof"]);
const ALLOWED_BINARY = new Set([
  "+", "-", "*", "/", "%", "**", "===", "!==", "==", "!=", "<", "<=", ">", ">=",
]);
const ALLOWED_LOGICAL = new Set(["&&", "||", "??"]);
const ALLOWED_ASSIGN = new Set(["=", "+=", "-=", "*=", "/="]);

const DANGEROUS_CSS_RE =
  /javascript\s*:|vbscript\s*:|expression\s*\(|@import|behavior\s*:|-moz-binding|data\s*:\s*text\/html/i;

function validateImportSource(specifier: string) {
  const valid =
    specifier === "react" ||
    specifier === "@ttdk-design-system/library-react" ||
    (/^@ttdk-design-system\/library-react\/(?:web|webview)\/[a-zA-Z0-9/_-]+(?:\.css)?$/.test(
      specifier
    ) &&
      !specifier.includes("..")) ||
    /^\.\/[a-zA-Z0-9_-]+\.css$/.test(specifier);

  if (!valid) {
    throw new PlaygroundSecurityError(
      `Impor modul "${specifier}" tidak diizinkan di Playground. Hanya modul React dan @ttdk-design-system/library-react yang diperbolehkan.`,
      "syntax"
    );
  }
}

function validateRawCode(code: string) {
  if (typeof code !== "string") {
    throw new PlaygroundSecurityError("Input kode tidak valid.", "input");
  }
  if (code.length > 50_000) {
    throw new PlaygroundSecurityError(
      `Ukuran kode melebihi batas maksimum (${(50_000).toLocaleString("id-ID")} karakter).`,
      "input"
    );
  }
  if (/[[\]()!+]{20,}/.test(code)) {
    throw new PlaygroundSecurityError(
      "Kode terdeteksi mengandung pola obfuskasi (seperti JSFuck) yang diblokir demi keamanan.",
      "input"
    );
  }
  if (/<\s*\/?\s*script\b/i.test(code)) {
    throw new PlaygroundSecurityError(
      "Tag <script> tidak diizinkan di dalam Playground.",
      "html"
    );
  }
  const stripped = code.replace(/[\u0000-\u0020]+/g, "").toLowerCase();
  if (
    stripped.includes("javascript:") ||
    stripped.includes("vbscript:") ||
    stripped.includes("data:text/html") ||
    stripped.includes("data:application/javascript") ||
    stripped.includes("data:text/javascript")
  ) {
    throw new PlaygroundSecurityError(
      "Skema URI berbahaya (javascript:, vbscript:, atau data:text/html) tidak diizinkan.",
      "input"
    );
  }

  const importRe = /^[ \t]*import\s+(?:[^;"'\n]*?\s+from\s+)?["']([^"']+)["']/gm;
  let match: RegExpExecArray | null;
  while ((match = importRe.exec(code)) !== null) {
    validateImportSource(match[1]);
  }
}

function isDomObject(val: unknown): boolean {
  if (!val || typeof val !== "object") return false;
  if (
    val === window ||
    val === document ||
    (typeof Node !== "undefined" && val instanceof Node) ||
    (typeof Window !== "undefined" && val instanceof Window)
  ) {
    return true;
  }
  const tag = Object.prototype.toString.call(val);
  return (
    tag === "[object Window]" ||
    tag === "[object HTMLDocument]" ||
    tag === "[object Document]" ||
    /^\[object HTML.*Element\]$/.test(tag) ||
    /^\[object SVG.*Element\]$/.test(tag)
  );
}

function sanitizeEventTarget(target: Record<string, unknown> | null | undefined) {
  if (!target || typeof target !== "object") return undefined;
  const safe: Record<string, unknown> = Object.create(null);
  if (typeof target.value === "string" || typeof target.value === "number") {
    safe.value = target.value;
  }
  if (typeof target.checked === "boolean") safe.checked = target.checked;
  if (typeof target.name === "string") safe.name = target.name;
  if (typeof target.id === "string") safe.id = target.id;
  if (typeof target.type === "string") safe.type = target.type;
  return Object.freeze(safe);
}

function sanitizeValue(val: unknown, depth = 0): unknown {
  if (depth > 4) return undefined;
  if (val == null || typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
    return val;
  }
  if (val instanceof Date) return new Date(val.getTime());
  if (React.isValidElement(val)) return val;
  if (typeof val === "function") {
    const fn = val as (...a: unknown[]) => unknown;
    return isAllowedCallback(fn)
      ? fn
      : markSafeNative((...args: unknown[]) =>
          sanitizeValue(fn(...args.map((a) => (isDomObject(a) ? undefined : a))), depth + 1)
        );
  }
  if (
    typeof val === "object" &&
    ((typeof Event !== "undefined" && val instanceof Event) ||
      "nativeEvent" in val ||
      (typeof (val as { type?: unknown }).type === "string" &&
        (typeof (val as { preventDefault?: unknown }).preventDefault === "function" ||
          "target" in val)))
  ) {
    const evt = val as Record<string, unknown>;
    const safe: Record<string, unknown> = Object.create(null);
    if (typeof evt.type === "string") safe.type = evt.type;
    if (typeof evt.key === "string") safe.key = evt.key;
    if (typeof evt.code === "string") safe.code = evt.code;
    if (typeof evt.altKey === "boolean") safe.altKey = evt.altKey;
    if (typeof evt.ctrlKey === "boolean") safe.ctrlKey = evt.ctrlKey;
    if (typeof evt.metaKey === "boolean") safe.metaKey = evt.metaKey;
    if (typeof evt.shiftKey === "boolean") safe.shiftKey = evt.shiftKey;
    safe.target = sanitizeEventTarget(evt.target as Record<string, unknown> | undefined);
    safe.currentTarget = sanitizeEventTarget(evt.currentTarget as Record<string, unknown> | undefined);
    safe.preventDefault = markSafeNative(() => {
      if (typeof evt.preventDefault === "function") (evt.preventDefault as () => void)();
    });
    safe.stopPropagation = markSafeNative(() => {
      if (typeof evt.stopPropagation === "function") (evt.stopPropagation as () => void)();
    });
    return Object.freeze(safe);
  }
  if (isDomObject(val)) return undefined;
  if (Array.isArray(val)) return val.map((item) => sanitizeValue(item, depth + 1));

  const proto = Object.getPrototypeOf(val);
  if (proto === Object.prototype || proto === null) {
    const safe: Record<string, unknown> = Object.create(null);
    const rec = val as Record<string, unknown>;
    for (const k of Object.keys(rec)) {
      if (!BANNED_PROPERTIES.has(k)) {
        safe[k] = sanitizeValue(rec[k], depth + 1);
      }
    }
    return Object.freeze(safe);
  }
  return undefined;
}

function sanitizeUrl(raw: string): string {
  const clean = raw
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#([0-9]+);?/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim();

  if (clean === "" || clean.startsWith("#") || (clean.startsWith("/") && !clean.startsWith("//"))) {
    return clean;
  }
  const lower = clean.toLowerCase();
  if (lower.startsWith("https://") || lower.startsWith("http://") || lower.startsWith("mailto:")) {
    return clean;
  }
  throw new PlaygroundSecurityError(
    `URL tidak aman diblokir: "${raw.slice(0, 60)}". Hanya protokol https:, http:, mailto:, atau path relatif yang diizinkan.`,
    "html"
  );
}

function sanitizeStyle(style: unknown): Record<string, string | number> {
  if (style == null) return {};
  if (typeof style !== "object" || Array.isArray(style)) {
    throw new PlaygroundSecurityError("Atribut style harus berupa objek CSS yang valid.", "html");
  }
  const out: Record<string, string | number> = {};
  const rec = style as Record<string, unknown>;
  for (const key of Object.keys(rec)) {
    if (BANNED_PROPERTIES.has(key) || /behavior|binding/i.test(key)) {
      throw new PlaygroundSecurityError(`Properti CSS "${key}" tidak diizinkan.`, "html");
    }
    const val = rec[key];
    if (typeof val === "number") {
      if (Number.isFinite(val)) out[key] = val;
    } else if (typeof val === "string") {
      if (DANGEROUS_CSS_RE.test(val)) {
        throw new PlaygroundSecurityError(
          `Nilai CSS pada properti "${key}" mengandung pola berbahaya.`,
          "html"
        );
      }
      out[key] = val;
    }
  }
  return out;
}

interface AstNode {
  type: string;
  [key: string]: unknown;
}

function validateAst(root: unknown) {
  let nodeCount = 0;

  function walk(node: AstNode | null | undefined, depth: number, parent?: AstNode, parentKey?: string) {
    if (!node || typeof node !== "object") return;
    if (depth > 40) {
      throw new PlaygroundSecurityError(
        "Kedalaman struktur kode melebihi batas maksimum (40).",
        "syntax"
      );
    }
    if (typeof node.type === "string") {
      if (++nodeCount > 4000) {
        throw new PlaygroundSecurityError(
          "Kompleksitas kode melebihi batas maksimum (4000 node AST).",
          "syntax"
        );
      }
      if (!ALLOWED_AST_TYPES.has(node.type)) {
        throw new PlaygroundSecurityError(
          `Sintaks JavaScript "${node.type}" tidak diizinkan di Playground demi keamanan.`,
          "syntax"
        );
      }

      switch (node.type) {
        case "ImportDeclaration": {
          const src = (node.source as { value?: unknown } | undefined)?.value;
          if (typeof src !== "string") {
            throw new PlaygroundSecurityError("Sumber impor tidak valid.", "syntax");
          }
          validateImportSource(src);
          break;
        }
        case "FunctionDeclaration":
        case "FunctionExpression":
        case "ArrowFunctionExpression":
          if (node.async) {
            throw new PlaygroundSecurityError("Fungsi async tidak diizinkan di Playground.", "syntax");
          }
          if (node.generator) {
            throw new PlaygroundSecurityError("Fungsi generator tidak diizinkan di Playground.", "syntax");
          }
          break;
        case "NewExpression": {
          const callee = node.callee as { type?: string; name?: string } | undefined;
          if (callee?.type !== "Identifier" || callee?.name !== "Date") {
            throw new PlaygroundSecurityError(
              'Operator "new" hanya diizinkan untuk Date di Playground.',
              "syntax"
            );
          }
          break;
        }
        case "UnaryExpression": {
          const op = String(node.operator ?? "");
          if (!ALLOWED_UNARY.has(op)) {
            throw new PlaygroundSecurityError(
              `Operator unary "${op}" tidak diizinkan di Playground.`,
              "syntax"
            );
          }
          const argType = (node.argument as { type?: string } | undefined)?.type;
          if (argType === "ArrayExpression" || argType === "ObjectExpression") {
            throw new PlaygroundSecurityError(
              "Operasi koersi obfuskasi pada array/objek tidak diizinkan.",
              "syntax"
            );
          }
          break;
        }
        case "BinaryExpression": {
          const op = String(node.operator ?? "");
          if (!ALLOWED_BINARY.has(op)) {
            throw new PlaygroundSecurityError(
              `Operator "${op}" tidak diizinkan di Playground.`,
              "syntax"
            );
          }
          const leftType = (node.left as { type?: string } | undefined)?.type;
          const rightType = (node.right as { type?: string } | undefined)?.type;
          if (
            op === "+" &&
            (leftType === "ArrayExpression" ||
              leftType === "ObjectExpression" ||
              rightType === "ArrayExpression" ||
              rightType === "ObjectExpression")
          ) {
            throw new PlaygroundSecurityError(
              "Operasi koersi obfuskasi (+ dengan array/objek) tidak diizinkan.",
              "syntax"
            );
          }
          break;
        }
        case "LogicalExpression": {
          const op = String(node.operator ?? "");
          if (!ALLOWED_LOGICAL.has(op)) {
            throw new PlaygroundSecurityError(`Operator logika "${op}" tidak diizinkan.`, "syntax");
          }
          break;
        }
        case "AssignmentExpression": {
          const op = String(node.operator ?? "");
          if (!ALLOWED_ASSIGN.has(op)) {
            throw new PlaygroundSecurityError(`Operator assignment "${op}" tidak diizinkan.`, "syntax");
          }
          if ((node.left as { type?: string } | undefined)?.type !== "Identifier") {
            throw new PlaygroundSecurityError(
              "Assignment hanya diizinkan pada variabel lokal (bukan properti objek).",
              "syntax"
            );
          }
          break;
        }
        case "UpdateExpression":
          if ((node.argument as { type?: string } | undefined)?.type !== "Identifier") {
            throw new PlaygroundSecurityError(
              "Operator increment/decrement hanya diizinkan pada variabel lokal.",
              "syntax"
            );
          }
          break;
        case "Literal":
          if (node.regex) {
            throw new PlaygroundSecurityError("Literal RegExp tidak diizinkan di Playground.", "syntax");
          }
          break;
        case "MemberExpression": {
          const prop = node.property as { type?: string; name?: string; value?: unknown } | undefined;
          if (!node.computed && prop?.type === "Identifier" && BANNED_PROPERTIES.has(String(prop.name))) {
            throw new PlaygroundSecurityError(
              `Akses properti ".${prop.name}" tidak diizinkan di Playground.`,
              "syntax"
            );
          }
          if (node.computed && prop?.type === "Literal") {
            const name = String(prop.value);
            if (BANNED_PROPERTIES.has(name)) {
              throw new PlaygroundSecurityError(
                `Akses properti ["${name}"] tidak diizinkan di Playground.`,
                "syntax"
              );
            }
          }
          break;
        }
        case "Property": {
          const key = node.key as { type?: string; name?: string; value?: unknown } | undefined;
          if (node.computed) {
            if (key?.type === "Literal" && BANNED_PROPERTIES.has(String(key.value))) {
              throw new PlaygroundSecurityError(
                `Properti objek "${String(key.value)}" tidak diizinkan.`,
                "syntax"
              );
            }
          } else if (
            key?.type === "Identifier" &&
            (key.name === "__proto__" ||
              key.name === "constructor" ||
              key.name === "prototype" ||
              key.name === "dangerouslySetInnerHTML")
          ) {
            throw new PlaygroundSecurityError(`Properti "${key.name}" tidak diizinkan.`, "syntax");
          } else if (
            key?.type === "Literal" &&
            (String(key.value) === "__proto__" ||
              String(key.value) === "constructor" ||
              String(key.value) === "prototype" ||
              String(key.value) === "dangerouslySetInnerHTML")
          ) {
            throw new PlaygroundSecurityError(
              `Properti "${String(key.value)}" tidak diizinkan.`,
              "syntax"
            );
          }
          break;
        }
        case "Identifier": {
          const name = String(node.name ?? "");
          const isPropertyKey =
            (parent?.type === "Property" && parentKey === "key" && !parent.computed) ||
            (parent?.type === "MemberExpression" && parentKey === "property" && !parent.computed) ||
            (parent?.type === "ImportSpecifier" && parentKey === "imported") ||
            (parent?.type === "ExportSpecifier" && parentKey === "exported");

          if (!isPropertyKey && BANNED_IDENTIFIERS.has(name)) {
            throw new PlaygroundSecurityError(
              `Akses ke identifier "${name}" tidak diizinkan di Playground demi keamanan.`,
              "syntax"
            );
          }
          break;
        }
      }
    }

    for (const key of Object.keys(node)) {
      if (key === "start" || key === "end" || key === "loc" || key === "type") continue;
      const child = node[key];
      if (Array.isArray(child)) {
        for (const item of child) {
          walk(item as AstNode, depth + 1, node, key);
        }
      } else if (child && typeof child === "object") {
        walk(child as AstNode, depth + 1, node, key);
      }
    }
  }

  walk(root as AstNode, 0);
}

interface RuntimeCallbacks {
  onRuntimeError?: (err: Error) => void;
  renderRuntimeError?: (err: Error) => React.ReactNode;
}

function createSandboxedJsx(allowedComponents: Set<unknown>, callbacks: RuntimeCallbacks) {
  const wrappedCache = new WeakMap<Function, React.ComponentType<Record<string, unknown>>>();

  return function sandboxedJsx(
    type: unknown,
    props: Record<string, unknown> | null,
    ...children: unknown[]
  ): React.ReactNode {
    const isHtml = typeof type === "string";
    let resolvedType: string | React.ComponentType<Record<string, unknown>> | typeof React.Fragment;

    if (isHtml) {
      const lower = (type as string).toLowerCase();
      if (!ALLOWED_HTML_TAGS.has(lower)) {
        throw new PlaygroundSecurityError(
          `Elemen HTML <${type}> tidak diizinkan di Playground demi keamanan.`,
          "html"
        );
      }
      resolvedType = lower;
    } else if (type === React.Fragment) {
      resolvedType = React.Fragment;
    } else if (allowedComponents.has(type)) {
      resolvedType = type as React.ComponentType<Record<string, unknown>>;
    } else if (typeof type === "function") {
      // Components authored inside the sandboxed module
      const fn = type as Function;
      if (callbacks.renderRuntimeError) {
        let wrapped = wrappedCache.get(fn);
        if (!wrapped) {
          wrapped = function SafeUserComponent(p: Record<string, unknown>) {
            try {
              return (fn as (props: Record<string, unknown>) => React.ReactNode)(p);
            } catch (err) {
              const e = err instanceof Error ? err : new Error(String(err));
              return callbacks.renderRuntimeError!(e);
            }
          };
          wrappedCache.set(fn, wrapped);
        }
        resolvedType = wrapped;
      } else {
        resolvedType = type as React.ComponentType<Record<string, unknown>>;
      }
    } else {
      throw new PlaygroundSecurityError(
        "Tipe komponen tidak dikenali atau tidak diizinkan di Playground.",
        "html"
      );
    }

    let safeProps: Record<string, unknown> | null = null;
    if (props && typeof props === "object") {
      safeProps = {};
      for (const key of Object.keys(props)) {
        if (BANNED_PROPERTIES.has(key) || BLOCKED_PROPS.has(key)) {
          throw new PlaygroundSecurityError(
            `Atribut "${key}" tidak diizinkan di Playground demi keamanan.`,
            "html"
          );
        }
        const val = props[key];
        if (key === "ref" && isHtml) {
          throw new PlaygroundSecurityError(
            'Atribut "ref" pada elemen HTML tidak diizinkan di Playground.',
            "html"
          );
        }
        if (/^on[A-Za-z]/.test(key)) {
          if (typeof val === "string") {
            throw new PlaygroundSecurityError(
              `Event handler "${key}" tidak boleh berupa string inline JavaScript.`,
              "html"
            );
          }
          if (isHtml && !ALLOWED_HTML_EVENTS.has(key)) {
            throw new PlaygroundSecurityError(
              `Event handler "${key}" pada elemen HTML <${String(resolvedType)}> tidak diizinkan.`,
              "html"
            );
          }
          if (typeof val === "function") {
            safeProps[key] = (...args: unknown[]) => {
              const cleanArgs = args.map((a) => sanitizeValue(a));
              try {
                return (val as (...a: unknown[]) => unknown)(...cleanArgs);
              } catch (err) {
                const e = err instanceof Error ? err : new Error(String(err));
                if (callbacks.onRuntimeError) {
                  callbacks.onRuntimeError(e);
                  return undefined;
                }
                throw e;
              }
            };
          } else if (val != null) {
            safeProps[key] = val;
          }
          continue;
        }

        if (isHtml) {
          const isAria = key.startsWith("aria-");
          const isData =
            key.startsWith("data-") && !/^data-(html|script|url|src|href)$/i.test(key);
          if (!ALLOWED_HTML_ATTRS.has(key) && !isAria && !isData) {
            throw new PlaygroundSecurityError(
              `Atribut "${key}" pada elemen HTML <${String(resolvedType)}> tidak diizinkan.`,
              "html"
            );
          }
        }

        if (URL_ATTRS.has(key) && typeof val === "string") {
          safeProps[key] = sanitizeUrl(val);
          continue;
        }

        if (key === "style" && val != null) {
          safeProps[key] = sanitizeStyle(val);
          continue;
        }

        // Handle JSX elements passed inside props (e.g. footer={<div/>}) or render callbacks
        safeProps[key] = val;
      }
    }

    return React.createElement(
      resolvedType as React.ElementType,
      safeProps,
      ...(children as React.ReactNode[])
    );
  };
}

export function compilePlaygroundCode(
  code: string,
  ttdkScope: Record<string, unknown>,
  callbacks: RuntimeCallbacks = {}
): React.ComponentType | null {
  if (!code || !code.trim()) return null;

  validateRawCode(code);

  // Build safe TTDK barrel & component allowlist
  const safeTtdk: Record<string, unknown> = Object.create(null);
  const allowedComponents = new Set<unknown>();

  for (const key of Object.keys(ttdkScope)) {
    const val = ttdkScope[key];
    if (key === "toast" && typeof val === "function") {
      const fn = val as Function & Record<string, unknown>;
      const safeToast = markSafeNative((msg: unknown, opts?: unknown) => fn(msg, opts)) as unknown as Record<string, unknown>;
      for (const method of ["success", "error", "info", "warning", "message", "loading", "dismiss"]) {
        if (typeof fn[method] === "function") {
          const sub = fn[method] as (...args: unknown[]) => unknown;
          safeToast[method] = markSafeNative((...args: unknown[]) => sub(...args));
        }
      }
      safeTtdk[key] = safeToast;
      continue;
    }
    safeTtdk[key] = val;
    if (val != null) allowedComponents.add(val);
  }

  const jsxFactory = markSafeNative(createSandboxedJsx(allowedComponents, callbacks));

  // Step 1: Transpile JSX + TS (keep imports for AST check)
  let moduleJs: string;
  try {
    moduleJs = transform(code, {
      transforms: ["jsx", "typescript"],
      jsxPragma: "__jsx",
      jsxFragmentPragma: "__Fragment",
      production: true,
    }).code;
  } catch (err) {
    throw new Error(
      `Kesalahan sintaks TypeScript/JSX: ${err instanceof Error ? err.message : String(err)}`
    );
  }

  // Step 2: Parse & validate AST against PlaygroundSecurityError policies
  let ast: acorn.Program;
  try {
    ast = acorn.parse(moduleJs, {
      ecmaVersion: 2022,
      sourceType: "module",
      allowReturnOutsideFunction: false,
    });
  } catch (err) {
    throw new Error(
      `Kesalahan sintaks JavaScript/TSX: ${err instanceof Error ? err.message : String(err)}`
    );
  }
  validateAst(ast);

  // Step 3: Transpile JSX + TS + CommonJS imports so modules resolve cleanly
  const cjsCode = transform(code, {
    transforms: ["jsx", "typescript", "imports"],
    jsxPragma: "__jsx",
    jsxFragmentPragma: "__Fragment",
    production: true,
  }).code;

  const reactApi = {
    createElement: jsxFactory,
    Fragment: React.Fragment,
    useState: React.useState,
    useEffect: React.useEffect,
    useMemo: React.useMemo,
    useCallback: React.useCallback,
    useRef: React.useRef,
  };

  function sandboxRequire(specifier: string) {
    if (specifier === "react") {
      return { default: reactApi, ...reactApi };
    }
    if (specifier.endsWith(".css")) {
      return { default: {} };
    }
    if (specifier === "@ttdk-design-system/library-react") {
      return { default: safeTtdk, ...safeTtdk };
    }
    if (specifier.startsWith("@ttdk-design-system/library-react/")) {
      const clean = specifier
        .replace(/^@ttdk-design-system\/library-react\/(?:web\/|webview\/)?/, "")
        .replace(/\.[a-z]+$/, "");
      const pascal = clean
        .split(/[-_/]/)
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join("");
      const exactKey = Object.keys(safeTtdk).find(
        (k) => k.toLowerCase() === clean.toLowerCase()
      );
      const comp =
        safeTtdk[pascal] ||
        safeTtdk[clean] ||
        safeTtdk[clean.toLowerCase()] ||
        (exactKey ? safeTtdk[exactKey] : undefined);
      return comp
        ? { default: comp, [pascal]: comp, [clean]: comp, ...safeTtdk }
        : { default: safeTtdk, ...safeTtdk };
    }
    throw new PlaygroundSecurityError(`Modul "${specifier}" tidak diizinkan.`, "syntax");
  }

  const exportsObj: Record<string, unknown> = {};
  const moduleObj = { exports: exportsObj };

  const shadowedBanned = Array.from(BANNED_IDENTIFIERS).filter(
    (id) => id !== "require" && id !== "module" && id !== "exports" && id !== "arguments"
  );

  const argNames = [
    "require",
    "exports",
    "module",
    "__jsx",
    "__Fragment",
    "React",
    "TTDK",
    ...shadowedBanned,
  ];
  const argValues = [
    sandboxRequire,
    exportsObj,
    moduleObj,
    jsxFactory,
    React.Fragment,
    reactApi,
    safeTtdk,
    ...shadowedBanned.map(() => undefined),
  ];

  // Execute transpiled CommonJS module inside strict closure
  const runner = new Function(...argNames, `"use strict";\n${cjsCode}`);
  runner(...argValues);

  const exported = (moduleObj.exports as Record<string, unknown>)?.default ?? moduleObj.exports;
  if (typeof exported !== "function") {
    return null;
  }

  const Comp = markSandboxFn(exported as React.ComponentType);
  if (callbacks.renderRuntimeError) {
    return function SafePlaygroundRoot() {
      try {
        return React.createElement(Comp);
      } catch (err) {
        const e = err instanceof Error ? err : new Error(String(err));
        return callbacks.renderRuntimeError!(e);
      }
    };
  }
  return Comp;
}
