export const initTabs = () => {
  const tabButtons = document.querySelectorAll(".photography__tab");
  const tabPanels = document.querySelectorAll(".photography__panel");

  if (tabButtons.length && tabPanels.length) {
    tabButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const targetId = button.getAttribute("aria-controls");

        tabButtons.forEach((btn) => {
          btn.classList.remove("is-active");
          btn.setAttribute("aria-selected", "false");
        });

        tabPanels.forEach((panel) => {
          panel.classList.remove("is-active");
          panel.hidden = true;
        });

        button.classList.add("is-active");
        button.setAttribute("aria-selected", "true");

        const targetPanel = document.getElementById(targetId);
        if (targetPanel) {
          targetPanel.hidden = false;
          targetPanel.classList.add("is-active");
        }
      });
    });
  }
};
