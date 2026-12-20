/* ═══════════════════════════════════════════════════════════
   Admin Module Layout — shared structural CSS
   Loaded after style.css on admin.html
   ═══════════════════════════════════════════════════════════
   PURPOSE:
     Defensive !important overrides for admin-only layouts. Every rule
     is intentional — the base style.css definitions for these selectors
     are correct in isolation, but when combined with:
       - admin.html specific DOM structure
       - .admin-sidebar / .admin-main grid
       - injectable child content (JSON import, CA editor, ebook editor)
     …the base rules lose to specificity conflicts. This file's !important
     rules re-establish correct layout.
     
   HANDOFF RULES THIS FILE DEPENDS ON (do not modify without re-testing):
     • Rule 3  — !important on layout grid rules MUST be paired with
                 same-specificity mobile !important so mobile wins by
                 source order. Every !important here has a mobile pair.
     • Rule 5  — width: 100% MUST use :not([type="checkbox"]):not([type="radio"])
                 exclusion. The .editor-card textarea/select/input rule below
                 uses the exact pattern.
     • Rule 4  — DO NOT use display: flex on .modal-overlay globally.
                 (No modal rules in this file — that's in style.css.)
   
   DUPLICATE SELECTORS (from CSS diagnostic — Phase 4 consolidation target):
     This file redefines 16 selectors that also exist in style.css:
       .admin-header, .admin-header-actions, .admin-tabs,
       .admin-test-card, .admin-test-info, .admin-test-title,
       .admin-test-meta, .admin-test-actions, .editor-layout,
       .editor-card, .editor-grid-2, .admin-layout, .admin-main (×3)
     Phase 4 goal: merge these into style.css with proper specificity,
     delete this file. Do NOT delete before mobile regression testing.
   
   TESTING:
     After any change — hard refresh admin.html, verify:
       - admin sidebar (240px) at desktop, drawer at ≤900px
       - test cards full-width, action buttons right-aligned
       - editor 2-col grid on desktop, 1-col at ≤640px
       - CA workspace action buttons not clipped
       - Ebook editor form inputs full-width (checkbox/radio excluded)
   ═══════════════════════════════════════════════════════════ */

/* ─── Grid layout ─── */
/*-- ADMIN-LAYOUT-OVERRIDE: paired with mobile @media(max-width:900px) !important below (Rule 3) --*/
.admin-layout { display: grid !important; grid-template-columns: 240px minmax(0, 1fr) !important; gap: 20px !important; align-items: start !important; width: 100% !important; }
/*-- ADMIN-MAIN-OVERRIDE: style.css has 2 more definitions (main + CA block). This !important wins. --*/
.admin-main { min-width: 0 !important; width: 100% !important; overflow: visible !important; }

/* ─── Test card layout ─── */
.admin-test-card { display: flex !important; align-items: center !important; gap: 16px !important; width: 100% !important; min-width: 0 !important; box-sizing: border-box !important; overflow: visible !important; flex-wrap: nowrap !important; }
.admin-test-info { flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; overflow: visible !important; }
.admin-test-actions { flex: 0 0 auto !important; display: flex !important; gap: 6px !important; flex-wrap: wrap !important; justify-content: flex-end !important; align-content: flex-start !important; max-width: 55% !important; }
.admin-test-actions .btn { white-space: nowrap !important; flex-shrink: 0 !important; }
.admin-test-title { overflow-wrap: break-word !important; word-break: normal !important; hyphens: none !important; word-wrap: break-word !important; white-space: normal !important; min-width: 0 !important; }
.admin-test-meta { display: flex !important; flex-wrap: wrap !important; gap: 6px 10px !important; min-width: 0 !important; }
.admin-test-meta > * { flex-shrink: 0 !important; white-space: nowrap !important; }

/* ─── Editor layout ─── */
.editor-layout { display: flex !important; flex-direction: column !important; gap: 20px !important; width: 100% !important; }
.editor-card { width: 100% !important; box-sizing: border-box !important; }

/* FIX: width: 100% ONLY for text-like inputs — NOT checkbox/radio/file/submit/button */
/*-- HANDOFF-RULE-5: exact pattern required — do not simplify to `.editor-card input` --*/
.editor-card textarea,
.editor-card select,
.editor-card input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="submit"]):not([type="button"]) {
  width: 100% !important;
  box-sizing: border-box !important;
}

/* ─── 2-column form grid ─── */
.editor-grid-2 { display: grid !important; grid-template-columns: 2fr 1fr !important; gap: 16px !important; width: 100% !important; }
.editor-grid-2 > * { min-width: 0 !important; }

/* ─── Header & actions ─── */
.admin-header { display: flex !important; flex-wrap: wrap !important; align-items: center !important; justify-content: space-between !important; gap: 12px !important; }
.admin-header-actions { display: flex !important; flex-wrap: wrap !important; gap: 8px !important; align-items: center !important; }

/* ─── Tabs ─── */
.admin-tabs { display: flex !important; flex-wrap: nowrap !important; overflow-x: auto !important; width: 100% !important; box-sizing: border-box !important; }

/* ─── Tablet ─── */
/*-- ADMIN-LAYOUT-MOBILE-PAIR: source-order later than base rule above → wins on ≤900px (Rule 3) --*/
@media (max-width: 900px) {
  .admin-layout { grid-template-columns: minmax(0, 1fr) !important; display: block !important; }
  .admin-test-actions { max-width: none !important; }
}

/* ─── Mobile ─── */
@media (max-width: 640px) {
  .admin-test-card { flex-direction: column !important; align-items: stretch !important; gap: 12px !important; }
  .admin-test-actions { width: 100% !important; max-width: 100% !important; justify-content: flex-start !important; }
  .admin-test-actions .btn { flex: 1 1 auto !important; min-width: 0 !important; }
  .editor-grid-2 { grid-template-columns: 1fr !important; }
}
