// <exam-html> custom element: displays a trusted HTML fragment from exams.json
// and asks MathJax to typeset the math in it.
//
// Elm usage:
//   Html.node "exam-html" [ Html.Attributes.property "html" (Json.Encode.string fragment) ] []
//
// Rules (see CLAUDE.md):
// - Elm must never put children inside <exam-html>; this element owns its content.
// - No shadow DOM, so page CSS and MathJax reach the content.
// - This file must be loaded BEFORE the Elm bundle, so the element is defined
//   before Elm first sets the `html` property.

customElements.define("exam-html", class extends HTMLElement {
  set html(value) {
    if (value === this._html) return; // unchanged: skip re-typesetting on re-renders
    this._html = value;

    const mj = window.MathJax;
    if (mj && mj.typesetClear) mj.typesetClear([this]); // forget math typeset in old content
    this.innerHTML = value;

    if (mj && mj.startup && mj.startup.promise) {
      mj.startup.promise
        .then(() => mj.typesetPromise([this]))
        .catch((err) => console.error("MathJax typesetting failed", err));
    }
  }

  get html() {
    return this._html;
  }
});
