const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Simple Python highlighter: comment, string, keyword, number, function name
const TOKEN =
  /(#.*)|([frbFRB]?(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'))|\b(and|as|break|class|continue|def|elif|else|except|False|for|from|if|import|in|is|None|not|or|pass|return|True|try|while)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\()/g;
function highlight(line) {
  let html = "",
    last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const type = ["c", "s", "k", "n", "f"][m.slice(1).findIndex(Boolean)];
    html +=
      esc(line.slice(last, m.index)) +
      `<span class="${type}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return html + esc(line.slice(last));
}

const id = Number(new URLSearchParams(location.search).get("id"));
const a = ASSIGNMENTS.find((x) => x.number === id);
const page = document.getElementById("page");

if (!a) {
  page.innerHTML =
    '<h1>Assignment not found</h1><a class="btn" href="index.html">Back to Home</a>';
} else {
  document.title = a.title + " | PyCasebook";
  const lines = a.code.split(/\r?\n/);
  page.innerHTML = `
  <span class="num">Assignment ${a.number} of ${ASSIGNMENTS.length}</span><h1>${a.title}</h1>
  <span>${a.topic} <em class="badge ${a.difficulty}">${a.difficulty}</em></span>
  <h2>Description</h2><p>${a.description}</p>
  <h2>Question</h2><p>${a.question}</p>
  <h2>Python source code</h2>
  <div class="panel"><div class="bar"><span>${a.filename}</span><span>
    <button class="btn" id="copy">Copy Code</button>
    <a class="btn" href="assignments/${a.filename}" download="${a.filename}">Download Python File</a></span></div>
    <div class="code"><pre class="nums">${lines.map((_, i) => i + 1).join("\n")}</pre><pre id="src">\n${lines.map(highlight).join("\n")}</pre></div></div>
  <h2>Expected Output</h2>
  <p><span class="ok">Verified Sample Output</span> (${a.cases.length} ${a.cases.length > 1 ? "runs, one for each condition" : "run"})</p>
  ${a.cases
    .map(
      (c) => `<h3>${esc(c.label)}</h3>
  ${c.sample.map((x) => `<p class="note">${esc(x)}</p>`).join("")}
  <div class="panel term">${c.error ? '<div class="bar"><span class="warn">Ends with an error</span></div>' : ""}<pre class="out">${esc(c.output)}</pre></div>`,
    )
    .join("")}
  <p class="note">${a.note}</p>
  <div class="pager">
    ${id > 1 ? `<a class="btn" id="prev" href="assignment.html?id=${id - 1}">Previous Assignment</a>` : ""}
    ${id < ASSIGNMENTS.length ? `<a class="btn" id="next" href="assignment.html?id=${id + 1}">Next Assignment</a>` : ""}
    <a class="btn" href="index.html">Back to Home</a></div>`;

  const copy = document.getElementById("copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(a.code);
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Copy failed. Use Download";
    }
    setTimeout(() => (copy.textContent = "Copy Code"), 2000);
  });
}
