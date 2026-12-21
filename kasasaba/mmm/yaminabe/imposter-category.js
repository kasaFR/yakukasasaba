const roleList = document.querySelector(".mahjong-features");

if (roleList) {
  const categoryNames = ["インポスター", "マッド", "クルー", "第三陣営", "属性", "幽霊"];
  const originalChildren = Array.from(roleList.children);
  const groups = new Map();

  originalChildren.forEach((child) => {
    if (child.tagName !== "LI") {
      return;
    }

    const match = child.textContent.match(/^【([^】]+)】/);
    if (!match || !categoryNames.includes(match[1])) {
      return;
    }

    if (!groups.has(match[1])) {
      groups.set(match[1], []);
    }

    const roleEntry = [child];
    let sibling = child.nextElementSibling;
    while (sibling && sibling.tagName !== "LI") {
      roleEntry.push(sibling);
      sibling = sibling.nextElementSibling;
    }
    groups.get(match[1]).push(...roleEntry);
  });

  if (groups.size) {
    const output = [];
    const groupedEntries = new Set();
    groups.forEach((entries) => {
      entries.forEach((entry) => groupedEntries.add(entry));
    });

    originalChildren.forEach((child) => {
      if (child.tagName !== "LI" || !child.textContent.match(/^【([^】]+)】/)) {
        if (!groupedEntries.has(child)) {
          output.push(child);
        }
        return;
      }

      const match = child.textContent.match(/^【([^】]+)】/);
      if (!categoryNames.includes(match[1])) {
        output.push(child);
        return;
      }

      if (output.some((entry) => entry.dataset?.categoryName === match[1])) {
        return;
      }

      const category = document.createElement("li");
      category.className = `role-category ${match[1].toLowerCase()}-category`;
      category.dataset.categoryName = match[1];

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "category-toggle";
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = `【${match[1]}】`;

      const content = document.createElement("div");
      content.className = "category-content";
      content.hidden = true;

      groups.get(match[1]).forEach((entry) => content.append(entry));

      toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", expanded ? "false" : "true");
        toggle.classList.toggle("is-open", !expanded);
        content.hidden = expanded;
      });

      category.append(toggle, content);
      output.push(category);
    });

    roleList.replaceChildren(...output);
  }
}
