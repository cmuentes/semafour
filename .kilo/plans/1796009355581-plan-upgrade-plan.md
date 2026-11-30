# Plan Visual & Typographic Upgrade

Dramatically improve the readability, visual hierarchy, and scannability of the Plan document display in VS Code to look like a well-typeset technical specification.

## 1. Current Rendering Path

- **Component**: `packages/kilo-vscode/webview-ui/documents/DocumentPanel.tsx` renders the document content.
- **Markdown Engine**: Uses the `Markdown` component from `@kilocode/kilo-ui/markdown`.
- **Base Styles**: Default markdown typography is provided by `packages/ui/src/components/markdown.css`.
- **Interaction Layer**: `packages/kilo-vscode/webview-ui/diff-viewer/MarkdownAnnotationLayer.tsx` renders the gutter and annotations.

## 2. Proposed Design & Typography Changes

The upgrade will use a scoped CSS class `.am-document-plan` applied to the `.am-document-content` container.

### Typography (Scoped to `.am-document-plan`)

- **Headings**:
  - `h1`: `1.8rem`, `font-weight: 700`, `margin-block: 1.5rem 1rem`, `border-bottom: 1px solid var(--border-weak-base)`, `padding-bottom: 0.5rem`.
  - `h2`: `1.5rem`, `font-weight: 600`, `margin-block: 1.25rem 0.75rem`, `border-bottom: 1px solid var(--border-weaker-base)`, `padding-bottom: 0.25rem`.
  - `h3`: `1.25rem`, `font-weight: 600`, `margin-block: 1rem 0.5rem`.
  - `h4`, `h5`, `h6`: Incremental scale down from `1.1rem`.
- **Body Text**:
  - `p`: `line-height: 1.7`, `margin-bottom: 1.25rem`.
- **Lists**:
  - `ul, ol`: `margin-block: 1rem 1rem`, `padding-inline-start: 1.5rem`.
  - `li`: `margin-bottom: 0.5rem`.
  - `li > ul, li > ol`: `margin-top: 0.25rem`, `margin-bottom: 0.25rem`, `padding-inline-start: 1rem`.
- **Callouts (Blockquotes)**:
  - `blockquote`: `border-inline-start: 4px solid var(--border-strong-base)`, `background: var(--background-stronger)`, `padding: 0.75rem 1rem`, `margin-block: 1.5rem`, `border-radius: var(--radius-sm)`, `color: var(--text-weak)`.
- **Tables**:
  - `table`: `border: 1px solid var(--border-weak-base)`, `border-radius: var(--radius-sm)`, `overflow: hidden`, `margin-block: 1.5rem`.
  - `th`: `background: var(--background-stronger)`, `font-weight: 600`, `border-bottom: 1px solid var(--border-weak-base)`.
  - `td, th`: `padding: 0.75rem 1rem`.
- **Code**:
  - Inline `code`: `background: var(--background-stronger)`, `padding: 0.1rem 0.3rem`, `border-radius: 3px`, `font-size: 0.9em`.
  - `pre`: `margin-block: 1.5rem`, `border-radius: var(--radius-md)`.
- **Horizontal Rule**:
  - `hr`: `border: 0`, `border-top: 1px solid var(--border-weak-base)`, `margin-block: 2.5rem`.
- **Line Number Gutter**:
  - `.am-markdown-line-number`: `opacity: 0.3`, `transition: opacity 0.2s`, `&:hover { opacity: 1 }`.

## 3. Files to Change

- `packages/kilo-vscode/webview-ui/src/styles/plan-document.css` (NEW)
  - Contains all scoped CSS rules defined above.
- `packages/kilo-vscode/webview-ui/documents/DocumentPanel.tsx`
  - Import `plan-document.css`.
  - Apply `am-document-plan` class to `.am-document-content` if `isMarkdownPath(file())` and `file().includes('.kilo/plans/')`.

## 4. Test & Visual Verification Plan

- **Unit Testing**: Verify that `DocumentPanel` correctly applies the `.am-document-plan` class for files in the `.kilo/plans/` directory.
- **Manual Visual Verification**:
  - Open a generated Plan in the Agent Manager.
  - Confirm headings, spacing, and callouts match the design.
  - Switch between Dark and Light themes to ensure CSS variable usage is correct.
  - Verify that the line-number gutter is subtle and only becomes prominent on hover.
  - **Regression Check**: Open a standard Markdown file or a Chat message to ensure they are NOT affected by these styles.

## 5. Risks & Open Questions

- **Risk**: Heuristic-based identification (`.includes('.kilo/plans/')`) might catch non-plan markdown files if they are stored there.
- **Optional Prompt Enhancement**: Consider updating `packages/opencode/src/agent/prompt/plan.txt` to suggest using `---` for dividers and `>` for callouts to better utilize the new styles.
