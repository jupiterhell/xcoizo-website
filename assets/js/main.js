(() => {
  const body = document.body;
  body.classList.add("js-ready");

  // Tema tersimpan di perangkat pengunjung.
  const savedTheme = localStorage.getItem("xcoizo-theme");
  if (savedTheme === "dark") body.classList.add("dark");

  document.querySelectorAll(".theme-toggle").forEach(button => {
    button.addEventListener("click", () => {
      body.classList.toggle("dark");
      localStorage.setItem("xcoizo-theme", body.classList.contains("dark") ? "dark" : "light");
    });
  });

  // Navigasi mobile.
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.textContent = opened ? "×" : "☰";
    });
  }

  // Jam lokal Indonesia bagian barat.
  const clock = document.getElementById("local-clock");
  const updateClock = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false
    }).format(new Date()) + " WIB";
  };
  updateClock();
  if (clock) setInterval(updateClock, 1000);

  // Filter proyek.
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projects = document.querySelectorAll(".project-card");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    let visible = 0;
    projects.forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible++;
    });
    const empty = document.querySelector(".empty-state");
    if (empty) empty.hidden = visible !== 0;
  }));

  // Pencarian catatan.
  const search = document.getElementById("note-search");
  if (search) search.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase("id");
    let visible = 0;
    document.querySelectorAll(".note-entry").forEach(note => {
      const text = (note.innerText + " " + note.dataset.search).toLocaleLowerCase("id");
      const show = text.includes(query);
      note.hidden = !show;
      if (show) visible++;
    });
    const empty = document.getElementById("no-notes");
    if (empty) empty.hidden = visible !== 0;
  });

  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
})();