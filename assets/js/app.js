const $ = (id) => document.getElementById(id);
const topics = [...new Set(ASSIGNMENTS.map((a) => a.topic))].sort();
topics.forEach((t) => $("topic").add(new Option(t)));

const count = (level) =>
  ASSIGNMENTS.filter((a) => a.difficulty === level).length;
$("stats").innerHTML = [
  ["Total Assignments", ASSIGNMENTS.length],
  ["Total Topics", topics.length],
  ...["Beginner", "Intermediate", "Advanced"].map((l) => [l, count(l)]),
]
  .map(([name, n]) => `<li><b>${n}</b> ${name}</li>`)
  .join("");

function show() {
  const text = $("q").value.trim().toLowerCase();
  const list = ASSIGNMENTS.filter(
    (a) =>
      (a.title + " " + a.topic).toLowerCase().includes(text) &&
      (!$("topic").value || a.topic === $("topic").value) &&
      (!$("level").value || a.difficulty === $("level").value),
  );
  $("grid").innerHTML = list
    .map(
      (a) => `<a class="card" href="assignment.html?id=${a.number}">
    <span class="num">Assignment ${a.number}</span><h3>${a.title}</h3>
    <span>${a.topic} <em class="badge ${a.difficulty}">${a.difficulty}</em></span>
    <p>${a.description}</p><span class="btn">View Assignment</span></a>`,
    )
    .join("");
  $("empty").hidden = list.length > 0;
}
["q", "topic", "level"].forEach((id) => $(id).addEventListener("input", show));
$("clear").addEventListener("click", () => {
  $("q").value = $("topic").value = $("level").value = "";
  show();
});
show();
