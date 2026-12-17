/* ═══════════════════════════════════════════════════════════
   Admin Module Layout — shared structural CSS
   Scope: admin.html only (loaded after style.css)
   Fixes: narrow columns, char-by-char wrap, button overlap
   ═══════════════════════════════════════════════════════════ */

/* ─── Grid layout ─── */
.admin-layout {
  display: grid !important;
  grid-template-columns: 240px minmax(0, 1fr) !important;
  gap: 20px !important;
  align-items: start !important;
  width: 100% !important;
}

.admin-main {
  min-width: 0 !important;
  width: 100% !important;
  overflow: visible !important;
}

/* ─── Card layout — hard flex ─── */
.admin-test-card {
  display: flex !important;
  align-items: center !important;
  gap: 16px !important;
  width: 100% !important;
  min-width: 0 !important;
  box-sizing: border-box !important;
  overflow: visible !important;
  flex-wrap: nowrap !important;
}

.admin-test-info {
  flex: 1 1 auto !important;
  min-width: 0 !important;
  width: auto !important;
  overflow: visible !important;
}

.admin-test-actions {
  flex: 0 0 auto !important;
  display: flex !important;
  gap: 6px !important;
  flex-wrap: wrap !important;
  justify-content: flex-end !important;
  align-content: flex-start !important;
  max-width: 55% !important;
}

.admin-test-actions .btn {
  white-space: nowrap !important;
  flex-shrink: 0 !important;
}

/* ─── Title — fix char-by-char wrap ─── */
.admin-test-title {
  overflow-wrap: break-word !important;
  word-break: normal !important;
  hyphens: none !important;
  word-wrap: break-word !important;
  white-space: normal !important;
  min-width: 0 !important;
}

.admin-test-meta {
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 6px 10px !important;
  min-width: 0 !important;
}

.admin-test-meta > * {
  flex-shrink: 0 !important;
  white-space: nowrap !important;
}

/* ─── Editor screens ─── */
.editor-layout {
  display: flex !important;
  flex-direction: column !important;
  gap: 20px !important;
  width: 100% !important;
}

.editor-card {
  width: 100% !important;
  box-sizing: border-box !important;
}

.editor-card textarea,
.editor-card input,
.editor-card select {
  width: 100% !important;
  box-sizing: border-box !important;
}

.editor-grid-2 {
  display: grid !important;
  grid-template-columns: 2fr 1fr !important;
  gap: 16px !important;
  width: 100% !important;
}

/* ─── Admin header wrapping ─── */
.admin-header {
  display: flex !important;
  flex-wrap: wrap !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 12px !important;
}

.admin-header-actions {
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 8px !important;
  align-items: center !important;
}

/* ─── Admin tabs ─── */
.admin-tabs {
  display: flex !important;
  flex-wrap: nowrap !important;
  overflow-x: auto !important;
  width: 100% !important;
  box-sizing: border-box !important;
}

/* ─── Tablet breakpoint ─── */
@media (max-width: 900px) {
  .admin-layout {
    grid-template-columns: minmax(0, 1fr) !important;
    display: block !important;
  }
  .admin-test-actions {
    max-width: none !important;
  }
}

/* ─── Mobile: stack cards ─── */
@media (max-width: 640px) {
  .admin-test-card {
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 12px !important;
  }
  .admin-test-actions {
    width: 100% !important;
    max-width: 100% !important;
    justify-content: flex-start !important;
  }
  .admin-test-actions .btn {
    flex: 1 1 auto !important;
    min-width: 0 !important;
  }
  .editor-grid-2 {
    grid-template-columns: 1fr !important;
  }
}
