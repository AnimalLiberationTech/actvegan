import { useEffect, useId, useRef, useState } from "react";
import { taskService } from "../services/taskService.js";

const PRIORITY_LABELS = { high: "High", medium: "Medium", low: "Low" };
const TYPE_LABELS = { action: "Action", research: "Research", review: "Review" };

/** Single editable draft row inside the preview list. */
function DraftRow({ draft, index, onChange, onRemove }) {
  return (
    <div className="draft-row">
      <div className="draft-row-header">
        <span className="draft-index">#{index + 1}</span>
        <span className={`priority priority-${draft.priority}`}>
          {PRIORITY_LABELS[draft.priority] ?? draft.priority}
        </span>
        {draft.type && (
          <span className="draft-type">{TYPE_LABELS[draft.type] ?? draft.type}</span>
        )}
        {draft.time_required && (
          <span className="draft-meta-pill">⏱ {draft.time_required}</span>
        )}
        <button
          type="button"
          className="btn-link draft-remove"
          aria-label={`Remove task ${index + 1}`}
          onClick={() => onRemove(index)}
        >
          Remove
        </button>
      </div>

      <input
        className="control draft-title-input"
        value={draft.title}
        maxLength={200}
        placeholder="Task title"
        onChange={(e) => onChange(index, { ...draft, title: e.target.value })}
      />

      {draft.description && (
        <p className="draft-description">{draft.description}</p>
      )}

      {(draft.skills?.length > 0 || draft.tools?.length > 0) && (
        <div className="draft-tags">
          {draft.skills.map((s) => (
            <span key={s} className="draft-tag draft-tag-skill">{s}</span>
          ))}
          {draft.tools.map((t) => (
            <span key={t} className="draft-tag draft-tag-tool">{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Modal dialog: textarea → "Generate" → editable preview list → "Create all".
 *
 * Props:
 *   open        boolean — whether the dialog is visible
 *   onClose     () => void
 *   onCommit    (createdTasks: Task[]) => void — called after all tasks are saved
 */
function BuildTasksModal({ open, onClose, onCommit }) {
  const dialogRef = useRef(null);
  const textareaId = useId();

  const [text, setText] = useState("");
  const [drafts, setDrafts] = useState(null);   // null = not yet generated
  const [generating, setGenerating] = useState(false);
  const [committing, setCommitting] = useState(false);
  const [error, setError] = useState(null);

  // Sync <dialog> open state and trap focus
  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open) {
      if (!el.open) el.showModal();
    } else {
      if (el.open) el.close();
    }
  }, [open]);

  const handleClose = () => {
    setText("");
    setDrafts(null);
    setError(null);
    onClose();
  };

  // Close on native dialog cancel (Escape key)
  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const handleCancel = (e) => { e.preventDefault(); handleClose(); };
    el.addEventListener("cancel", handleCancel);
    return () => el.removeEventListener("cancel", handleCancel);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setGenerating(true);
    setError(null);
    setDrafts(null);

    const result = await taskService.buildTasks(text.trim());
    setGenerating(false);

    if (!result.success) {
      setError(result.error);
      return;
    }
    setDrafts(result.data);
  };

  const handleDraftChange = (index, updated) => {
    setDrafts((prev) => prev.map((d, i) => (i === index ? updated : d)));
  };

  const handleDraftRemove = (index) => {
    setDrafts((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCommit = async () => {
    if (!drafts?.length) return;
    setCommitting(true);
    setError(null);

    const result = await taskService.commitBuiltTasks(drafts);
    setCommitting(false);

    if (!result.success) {
      setError(result.error);
      return;
    }
    onCommit(result.data);
    handleClose();
  };

  return (
    <dialog ref={dialogRef} className="build-tasks-dialog" aria-labelledby="btd-title">
      <div className="btd-inner">
        <div className="btd-header">
          <h2 id="btd-title">Generate tasks with AI</h2>
          <button
            type="button"
            className="btd-close"
            aria-label="Close"
            onClick={handleClose}
          >
            ✕
          </button>
        </div>

        {error && <div className="notice notice-error">{error}</div>}

        {/* Step 1 — input */}
        {!drafts && (
          <form onSubmit={handleGenerate} className="btd-generate-form">
            <label className="field" htmlFor={textareaId}>
              <span className="field-label">Describe the work to break down</span>
              <textarea
                id={textareaId}
                className="control"
                rows={5}
                placeholder="e.g. Organise a leafleting campaign at the central market this weekend…"
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={generating}
              />
            </label>
            <div className="btd-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={generating || !text.trim()}
              >
                {generating ? "Generating…" : "Generate tasks"}
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleClose}>
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Step 2 — preview & edit */}
        {drafts && (
          <div className="btd-preview">
            <p className="btd-preview-hint">
              Review and edit the tasks below, then click <strong>Create all</strong> to save them.
            </p>

            {drafts.length === 0 ? (
              <p className="empty-state">No tasks were generated. Try a more detailed description.</p>
            ) : (
              <div className="btd-draft-list">
                {drafts.map((draft, i) => (
                  <DraftRow
                    key={i}
                    index={i}
                    draft={draft}
                    onChange={handleDraftChange}
                    onRemove={handleDraftRemove}
                  />
                ))}
              </div>
            )}

            <div className="btd-actions">
              <button
                type="button"
                className="btn btn-primary"
                disabled={committing || drafts.length === 0}
                onClick={handleCommit}
              >
                {committing ? "Creating…" : `Create all (${drafts.length})`}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                disabled={committing}
                onClick={() => { setDrafts(null); setError(null); }}
              >
                ← Regenerate
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                disabled={committing}
                onClick={handleClose}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

export default BuildTasksModal;
