const roleList = document.querySelector(".mahjong-features");

if (roleList) {
  const madEntries = [];
  const children = Array.from(roleList.children);

  children.forEach((child) => {
    if (child.tagName !== "LI") {
      return;
    }

    if (!child.textContent.startsWith("【マッド】")) {
      return;
    }

    const entry = [child];
    let sibling = child.nextElementSibling;

    while (sibling && sibling.tagName !== "LI") {
      entry.push(sibling);
      sibling = sibling.nextElementSibling;
    }

    madEntries.push(...entry);
  });

  if (madEntries.length) {
    madEntries.forEach((entry) => roleList.removeChild(entry));

    const category = document.createElement("li");
    category.className = "role-category mad-category";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "category-toggle mad-category-toggle";
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "【マッド】";

    const content = document.createElement("div");
    content.className = "category-content mad-category-content";
    content.hidden = true;

    madEntries.forEach((entry) => content.append(entry));

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", expanded ? "false" : "true");
      toggle.classList.toggle("is-open", !expanded);
      content.hidden = expanded;
    });

    category.append(toggle, content);

    const nextCategory = Array.from(roleList.children).find((child) =>
      child.tagName === "LI" &&
      !child.classList.contains("imposter-category")
    );

    if (nextCategory) {
      roleList.insertBefore(category, nextCategory);
    } else {
      roleList.append(category);
    }
  }
}
