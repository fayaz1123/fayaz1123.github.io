// Render publications from publications.json (kept fresh by the
// scheduled GitHub Action in .github/workflows/update-scholar.yml).
document.getElementById("year").textContent = new Date().getFullYear();

fetch("publications.json")
  .then((r) => {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  })
  .then((data) => {
    const list = document.getElementById("pub-list");
    data.publications.forEach((pub) => {
      const li = document.createElement("li");

      const year = document.createElement("span");
      year.className = "pub-year";
      year.textContent = pub.year || "";

      const body = document.createElement("div");
      body.className = "pub-body";

      const title = document.createElement("div");
      title.className = "pub-title";
      if (pub.url) {
        const a = document.createElement("a");
        a.href = pub.url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = pub.title;
        title.appendChild(a);
      } else {
        title.textContent = pub.title;
      }

      const meta = document.createElement("div");
      meta.className = "pub-meta";
      // Bold my own name within the author list
      pub.authors.split(/(M\.\s?(?:F\.\s?B\.|D\.|N\.)?\s?(?:Fayaz\s)?(?:B\.\s)?Hossen|F\. Hossen)/).forEach(
        (part, i) => {
          const span = document.createElement("span");
          if (i % 2 === 1) span.className = "self";
          span.textContent = part;
          meta.appendChild(span);
        }
      );
      meta.appendChild(document.createTextNode(" — "));

      const venue = document.createElement("span");
      venue.className = "pub-venue";
      venue.textContent = pub.venue;
      meta.appendChild(venue);

      if (pub.citations > 0) {
        const cites = document.createElement("span");
        cites.className = "pub-cites";
        cites.textContent =
          pub.citations + (pub.citations === 1 ? " citation" : " citations");
        meta.appendChild(cites);
      }

      body.appendChild(title);
      body.appendChild(meta);
      li.appendChild(year);
      li.appendChild(body);
      list.appendChild(li);
    });
  })
  .catch(() => {
    const list = document.getElementById("pub-list");
    const li = document.createElement("li");
    li.innerHTML =
      'Could not load the publication list — see my <a href="https://scholar.google.com/citations?user=_ZuGWFoAAAAJ&hl=en" target="_blank" rel="noopener">Google Scholar profile</a>.';
    list.appendChild(li);
  });
