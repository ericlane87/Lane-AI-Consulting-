(() => {
  const button = document.getElementById("report-demo-run");
  if (!button) return;
  const output = document.getElementById("report-demo-output");
  const status = document.getElementById("report-demo-status");
  const rows = document.getElementById("report-demo-rows");
  const review = document.getElementById("report-demo-review");
  const correct = document.getElementById("report-demo-correct");
  const sourceFiles = [
    { team: "North", csv: "id,amount\nN-101,300\nN-102,225" },
    { team: "South", csv: "id,amount\nS-102,150\nS-103," },
    { team: "West", csv: "id,amount\nW-101,210\nW-102,180" },
  ];
  const drawRow = (summary) => {
    const tr = document.createElement("tr");
    tr.classList.toggle("needs-review", summary.flagged > 0);
    [summary.team, summary.count, summary.flagged].forEach((value, index) => {
      const cell = document.createElement(index ? "td" : "th");
      if (!index) cell.scope = "row";
      cell.textContent = String(value);
      tr.append(cell);
    });
    return tr;
  };
  button.addEventListener("click", () => {
    const combined = sourceFiles.flatMap(({ team, csv }) => {
      const source = correct.checked && team === "South" ? csv.replace("S-103,", "S-103,125") : csv;
      return source.split("\n").slice(1).map((line) => {
        const [id, amount] = line.split(",");
        return { team, id, valid: amount !== "" && Number.isFinite(Number(amount)) };
      });
    });
    const issues = combined.filter((record) => !record.valid);
    const summaries = sourceFiles.map(({ team }) => ({
      team,
      count: combined.filter((record) => record.team === team).length,
      flagged: issues.filter((record) => record.team === team).length,
    }));
    rows.replaceChildren(...summaries.map(drawRow));
    review.classList.toggle("is-clear", issues.length === 0);
    review.textContent = issues.length
      ? `Needs review: ${issues[0].id} in ${issues[0].team}. The amount is missing.`
      : "All clear. Every record has an amount.";
    output.hidden = false;
    status.textContent = `${sourceFiles.length} files combined · ${combined.length} records checked · ${issues.length} ${issues.length === 1 ? "issue" : "issues"} found.`;
    button.textContent = "Run it again";
  });
  button.hidden = false;
})();
