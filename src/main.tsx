import "./lib/first-page";
import { hydrateRoot } from "react-dom/client";
import { HelmetProvider } from 'react-helmet-async';
import App from "./App.tsx";
import "./index.css";

// i18n is deferred — React mounts immediately, translations load async in background.
// This prevents 134KB of inline translation data from blocking First Contentful Paint.
import("./i18n.ts");

// Auto-recover from Vite chunk loading errors (stale cache after new deployments)
window.addEventListener('vite:preloadError', () => {
  const key = 'vite-reload-count';
  const count = Number(sessionStorage.getItem(key) || 0);
  if (count < 1) {
    sessionStorage.setItem(key, String(count + 1));
    window.location.reload();
  } else {
    console.warn('Vite preload error: reload already attempted, not reloading again.');
  }
});

// Patch DOM methods to prevent React from crashing when Google Translate modifies the DOM
if (typeof Node === 'function' && Node.prototype) {
  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function(child: Node) {
    if (child.parentNode !== this) {
      if (console) console.warn('React attempted to remove a child from a different parent (likely due to Google Translate). Suppressing crash.');
      return child;
    }
    return originalRemoveChild.apply(this, [child] as any);
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function(newNode: Node, referenceNode: Node | null) {
    if (referenceNode && referenceNode.parentNode !== this) {
      if (console) console.warn('React attempted to insert before a node from a different parent (likely due to Google Translate). Suppressing crash.');
      return newNode;
    }
    return originalInsertBefore.apply(this, [newNode, referenceNode] as any);
  };
}

hydrateRoot(document.getElementById("root")!,
    <HelmetProvider>
        <App />
    </HelmetProvider>
);


