import { useEffect, useRef, useState } from "react";
import { Toaster, toast } from "sonner";
import { LegalPage } from "./LegalPages.jsx";
import "./App.css";

const MAX_SVG_BYTES = 10 * 1024 * 1024;
const SIZE_ERROR = "SVG must be 10 MB or smaller.";
const COPYRIGHT_START_YEAR = 2026;
const FILE_ERROR_TOAST_ID = "file-selection-error";

function App() {
  const currentYear = new Date().getFullYear();
  const copyrightYears =
    currentYear === COPYRIGHT_START_YEAR
      ? String(COPYRIGHT_START_YEAR)
      : `${COPYRIGHT_START_YEAR}–${currentYear}`;
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const pageTitles = {
    "/about": "About",
    "/privacy": "Privacy Policy",
    "/terms": "Terms & Conditions",
  };
  const pageTitle = pageTitles[currentPath];
  const isHome = currentPath === "/";
  const [svgText, setSvgText] = useState("");
  const [fileName, setFileName] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");
  const [zoom, setZoom] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const fileInputRef = useRef(null);
  const previewPanelRef = useRef(null);
  const wholeViewButtonRef = useRef(null);

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ViewSVG` : "ViewSVG";
  }, [pageTitle]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    if (!isExpanded) return;
    const previewPanel = previewPanelRef.current;
    const previousFocus = document.activeElement;

    wholeViewButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsExpanded(false);
        return;
      }

      if (event.key !== "Tab" || !previewPanel) return;

      const focusableElements = [
        ...previewPanel.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ];
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (!firstElement || !lastElement) {
        event.preventDefault();
      } else if (
        event.shiftKey &&
        (activeElement === firstElement ||
          !previewPanel.contains(activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (activeElement === lastElement || !previewPanel.contains(activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (
        previousFocus instanceof HTMLElement &&
        document.contains(previousFocus)
      ) {
        previousFocus.focus();
      }
    };
  }, [isExpanded]);

  function setSvgSource(value, name) {
    setSvgText(value);
    setFileName(name);
    setError("");

    if (!value.trim()) {
      setPreviewUrl("");
      return;
    }

    if (value.length > MAX_SVG_BYTES) {
      setPreviewUrl("");
      setError(SIZE_ERROR);
      return;
    }

    const blob = new Blob([value], { type: "image/svg+xml" });
    if (blob.size > MAX_SVG_BYTES) {
      setPreviewUrl("");
      setError(SIZE_ERROR);
      return;
    }

    const parsed = new DOMParser().parseFromString(value, "image/svg+xml");
    if (
      parsed.querySelector("parsererror") ||
      parsed.documentElement.localName !== "svg"
    ) {
      setPreviewUrl("");
      setError("This does not look like a valid SVG.");
      return;
    }

    setPreviewUrl(URL.createObjectURL(blob));
    setZoom(1);
  }

  function changeZoom(amount) {
    setZoom((current) => Math.min(4, Math.max(0.25, current + amount)));
  }

  function setFilePickerFilter(event) {
    const userAgent = navigator.userAgent;
    const isAndroidChrome =
      /Android/i.test(userAgent) &&
      /Chrome\//i.test(userAgent) &&
      !/(?:EdgA|OPR|SamsungBrowser|Firefox|FxiOS)\//i.test(userAgent);

    if (isAndroidChrome) {
      event.currentTarget.removeAttribute("accept");
    } else {
      event.currentTarget.setAttribute("accept", ".svg");
    }
  }

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    toast.dismiss(FILE_ERROR_TOAST_ID);
    setError("");

    if (file.size > MAX_SVG_BYTES) {
      toast.error(SIZE_ERROR, { id: FILE_ERROR_TOAST_ID });
      event.target.value = "";
      return;
    }

    if (
      !file.name.toLowerCase().endsWith(".svg") &&
      file.type !== "image/svg+xml"
    ) {
      toast.error("Choose an SVG file to preview.", {
        id: FILE_ERROR_TOAST_ID,
      });
      event.target.value = "";
      return;
    }

    try {
      setSvgSource(await file.text(), file.name);
    } catch {
      toast.error("This file could not be read.", { id: FILE_ERROR_TOAST_ID });
    }
    event.target.value = "";
  }

  function clearSvg() {
    setSvgSource("", "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="topbar" inert={isExpanded}>
        <a className="brand" href="/">
          <img className="brand-icon" src="/viewsvg-icon.svg" alt="" />
          <h1>ViewSVG</h1>
        </a>
        {isHome ? (
          <div className="topbar-actions">
            <label className="upload-button">
              <input
                ref={fileInputRef}
                type="file"
                accept=".svg"
                onClick={setFilePickerFilter}
                onChange={handleFileChange}
              />
              <span aria-hidden="true">＋</span> Open SVG
            </label>
            {svgText && (
              <button className="clear-button" type="button" onClick={clearSvg}>
                Clear
              </button>
            )}
          </div>
        ) : (
          <a className="clear-button home-link" href="/">
            Open viewer
          </a>
        )}
      </header>

      {isHome ? (
        <main className="workspace" id="main-content">
          <section
            className="source-panel"
            aria-labelledby="source-heading"
            inert={isExpanded}
          >
            <div className="section-heading">
              <h2 id="source-heading">Source</h2>
              <span className="file-name">{fileName || "Paste SVG"}</span>
            </div>
            <textarea
              aria-label="SVG source"
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              placeholder={
                '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">\n  ...\n</svg>'
              }
              spellCheck="false"
              value={svgText}
              onChange={(event) =>
                setSvgSource(
                  event.target.value,
                  event.target.value ? "Pasted SVG" : "",
                )
              }
            />
            <div className="source-footer">
              <span>{svgText.length.toLocaleString()} characters</span>
              <span>SVG</span>
            </div>
          </section>

          <section
            ref={previewPanelRef}
            className={`preview-panel${isExpanded ? " is-expanded" : ""}`}
            aria-labelledby="preview-heading"
            aria-modal={isExpanded || undefined}
            role={isExpanded ? "dialog" : undefined}
          >
            <div className="section-heading">
              <h2 id="preview-heading">Preview</h2>
              <div className="preview-heading-tools">
                {error && (
                  <span className="error-message" role="alert">
                    {error}
                  </span>
                )}
                <div
                  className="preview-controls"
                  role="group"
                  aria-label="Preview controls"
                >
                  <button
                    className="control-button zoom-button"
                    type="button"
                    aria-label="Zoom out"
                    title="Zoom out"
                    disabled={!previewUrl || zoom <= 0.25}
                    onClick={() => changeZoom(-0.25)}
                  >
                    −
                  </button>
                  <output
                    className="zoom-level"
                    aria-label="Zoom level"
                    aria-live="polite"
                  >
                    {Math.round(zoom * 100)}%
                  </output>
                  <button
                    className="control-button zoom-button"
                    type="button"
                    aria-label="Zoom in"
                    title="Zoom in"
                    disabled={!previewUrl || zoom >= 4}
                    onClick={() => changeZoom(0.25)}
                  >
                    +
                  </button>
                  <button
                    className="control-button fit-button"
                    type="button"
                    title="Fit SVG to view"
                    disabled={!previewUrl}
                    onClick={() => setZoom(1)}
                  >
                    Fit
                  </button>
                  <button
                    ref={wholeViewButtonRef}
                    className="control-button whole-view-button"
                    type="button"
                    aria-label={isExpanded ? "Exit whole view" : "Whole view"}
                    aria-pressed={isExpanded}
                    title={isExpanded ? "Exit whole view (Esc)" : "Whole view"}
                    onClick={() => setIsExpanded((expanded) => !expanded)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="preview-stage">
              {previewUrl ? (
                <img
                  className="svg-preview"
                  src={previewUrl}
                  alt="SVG preview"
                  style={{ transform: `scale(${zoom})` }}
                />
              ) : (
                <p className="empty-message">Your preview will appear here</p>
              )}
            </div>
          </section>
        </main>
      ) : pageTitle ? (
        <LegalPage path={currentPath} />
      ) : (
        <main className="legal-layout" id="main-content">
          <article className="legal-content">
            <h2>Page not found</h2>
            <p>This ViewSVG page does not exist.</p>
            <a href="/">Return to the SVG viewer</a>
          </article>
        </main>
      )}
      <footer className="site-footer" inert={isExpanded}>
        <span>© {copyrightYears} ViewSVG</span>
        <span className="footer-dot" aria-hidden="true" />
        <span>Built by Pratham Jaiswal (MaxxDevs)</span>
        <span className="footer-dot" aria-hidden="true" />
        <nav className="footer-links" aria-label="Site information">
          <a href="/about">About</a>
          <span className="footer-dot" aria-hidden="true" />
          <a href="/privacy">Privacy</a>
          <span className="footer-dot" aria-hidden="true" />
          <a href="/terms">Terms</a>
        </nav>
      </footer>
      <aside
        className="patreon-landmark"
        aria-label="Support ViewSVG"
        inert={isExpanded}
      >
        <a
          className="floating-patreon"
          href="https://www.patreon.com/collection/1819237"
          target="_blank"
          rel="noopener noreferrer"
          id="floating-patreon-btn"
          aria-label="Support Me on Patreon"
          title="Support Me on Patreon"
        >
          <img
            width="20"
            height="20"
            src="https://res.cloudinary.com/dhzmockpa/image/upload/v1745674680/PATREON_SYMBOL_1_BLACK_RGB_trsdty.svg"
            alt="Support Me on Patreon"
          />
        </a>
      </aside>
      <div inert={isExpanded}>
        <Toaster
          position="bottom-center"
          duration={4500}
          closeButton
          richColors
        />
      </div>
    </div>
  );
}

export default App;
