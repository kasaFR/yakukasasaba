document.querySelectorAll(".mahjong-features").forEach((list) => {
  const items = Array.from(list.children);

  items.forEach((item, index) => {
    if (item.tagName !== "LI") {
      return;
    }

    item.classList.add("role-item");
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-expanded", "false");

    const details = [];
    for (let nextIndex = index + 1; nextIndex < items.length; nextIndex += 1) {
      if (items[nextIndex].tagName === "LI") {
        break;
      }
      if (items[nextIndex].tagName === "P") {
        items[nextIndex].classList.add("role-details");
        items[nextIndex].hidden = true;
        details.push(items[nextIndex]);
      }
    }

    details.forEach((detail, detailIndex) => {
      if (detailIndex === 0) {
        detail.classList.add("role-description");
        return;
      }

      detail.classList.add("role-settings");
      const settingContent = Array.from(detail.childNodes);
      const settingToggle = document.createElement("button");
      settingToggle.type = "button";
      settingToggle.className = "setting-toggle";
      settingToggle.setAttribute("aria-expanded", "false");
      settingToggle.textContent = "設定";

      const settingBody = document.createElement("div");
      settingBody.className = "setting-body";
      settingBody.hidden = true;
      settingContent.forEach((node) => settingBody.append(node));

      detail.replaceChildren(settingToggle, settingBody);

      settingToggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const expanded = settingToggle.getAttribute("aria-expanded") === "true";
        settingToggle.setAttribute("aria-expanded", expanded ? "false" : "true");
        settingToggle.classList.toggle("is-open", !expanded);
        settingBody.hidden = expanded;
      });
    });

    const toggle = () => {
      const expanded = item.getAttribute("aria-expanded") === "true";
      item.setAttribute("aria-expanded", expanded ? "false" : "true");
      item.classList.toggle("is-open", !expanded);
      details.forEach((detail) => {
        detail.hidden = expanded;
      });
    };

    item.addEventListener("click", toggle);
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  });
});
