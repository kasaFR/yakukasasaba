function startRoleSearch() {
  const input = document.querySelector("#role-search-input");
  const clearButton = document.querySelector(".role-search-clear");
  const roleList = document.querySelector(".mahjong-features");

  if (!input || !clearButton || !roleList) {
    return;
  }

  function normalizeText(text) {
    return (text || "")
      .normalize("NFKC")
      .toLocaleLowerCase()
      .replace(/[\u30a1-\u30f6]/g, (character) =>
        String.fromCharCode(character.charCodeAt(0) - 0x60)
      )
      .replace(/\s+/g, "");
  }

  function getDetails(roleItem) {
    const details = [];
    let sibling = roleItem.nextElementSibling;

    while (sibling && sibling.tagName !== "LI") {
      if (sibling.classList.contains("role-details")) {
        details.push(sibling);
      }
      sibling = sibling.nextElementSibling;
    }

    return details;
  }

  function resetSearch() {
    const roleItems = Array.from(roleList.querySelectorAll(".role-item"));
    const categories = Array.from(roleList.querySelectorAll(".role-category"));

    roleItems.forEach((roleItem) => {
      roleItem.hidden = false;
      roleItem.setAttribute("aria-expanded", "false");
      roleItem.classList.remove("is-open");

      getDetails(roleItem).forEach((detail) => {
        detail.hidden = true;
        const toggle = detail.querySelector(".setting-toggle");
        const body = detail.querySelector(".setting-body");
        if (toggle && body) {
          toggle.setAttribute("aria-expanded", "false");
          toggle.classList.remove("is-open");
          body.hidden = true;
        }
      });
    });

    categories.forEach((category) => {
      category.hidden = false;
      const toggle = category.querySelector(".category-toggle");
      const content = category.querySelector(".category-content");
      if (toggle && content) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.classList.remove("is-open");
        content.hidden = true;
      }
    });
  }

  function runSearch() {
    const query = normalizeText(input.value);
    clearButton.hidden = !input.value.trim();

    if (!query) {
      resetSearch();
      return;
    }

    const roleItems = Array.from(roleList.querySelectorAll(".role-item"));
    const categories = Array.from(roleList.querySelectorAll(".role-category"));

    roleItems.forEach((roleItem) => {
      const details = getDetails(roleItem);
      const targetText = [roleItem, ...details]
        .map((element) => element.textContent || "")
        .join(" ");
      const matches = normalizeText(targetText).includes(query);

      roleItem.hidden = !matches;

      if (!matches) {
        roleItem.setAttribute("aria-expanded", "false");
        roleItem.classList.remove("is-open");
        details.forEach((detail) => {
          detail.hidden = true;
        });
        return;
      }

      roleItem.setAttribute("aria-expanded", "true");
      roleItem.classList.add("is-open");
      details.forEach((detail) => {
        detail.hidden = false;
      });

      const category = roleItem.closest(".role-category");
      if (category) {
        const categoryToggle = category.querySelector(".category-toggle");
        const categoryContent = category.querySelector(".category-content");
        if (categoryToggle && categoryContent) {
          categoryToggle.setAttribute("aria-expanded", "true");
          categoryToggle.classList.add("is-open");
          categoryContent.hidden = false;
        }
      }
    });

    categories.forEach((category) => {
      category.hidden = !category.querySelector(".role-item:not([hidden])");
    });
  }

  input.removeEventListener("input", runSearch);
  input.addEventListener("input", runSearch);
  clearButton.addEventListener("click", () => {
    input.value = "";
    input.focus();
    resetSearch();
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      input.value = "";
      resetSearch();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startRoleSearch);
} else {
  startRoleSearch();
}
