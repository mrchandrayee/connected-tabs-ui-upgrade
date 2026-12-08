(() => {
  function connectTabs(config) {
    const nav = document.querySelector(config.nav);
    const tabs = [...nav.querySelectorAll('[role="tab"]')];
    const panels = [...document.querySelectorAll(config.panels)];
    const indicator = config.indicator ? document.querySelector(config.indicator) : null;

    function activate(index, focus = false) {
      const selected = tabs[index];
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach(panel => {
        const active = panel.id === selected.getAttribute("aria-controls");
        panel.hidden = !active;
        panel.classList.toggle("active", active);
      });
      if (indicator) indicator.style.transform = `translateX(${index * 100}%)`;
      if (focus) selected.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activate(index));
      tab.addEventListener("keydown", event => {
        let next = index;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(next, true);
      });
    });

    const initialIndex = Math.max(0, tabs.findIndex(tab => tab.classList.contains("active")));
    activate(initialIndex);
  }

  connectTabs({
    nav: ".basic-tab-nav",
    panels: ".basic-panel"
  });

  connectTabs({
    nav: ".premium-tab-nav",
    panels: ".premium-panel",
    indicator: ".premium-indicator"
  });
})();
