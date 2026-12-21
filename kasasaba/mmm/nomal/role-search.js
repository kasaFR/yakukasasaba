const roleSearchInput = document.querySelector("#role-search-input");
const roleSearchClear = document.querySelector(".role-search-clear");
const roleList = document.querySelector(".mahjong-features");

if (roleSearchInput && roleSearchClear && roleList) {
  const roleItems = Array.from(roleList.querySelectorAll(":scope > .role-item"));

  function getRoleDetails(roleItem) {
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

  function resetRole(roleItem) {
    const details = getRoleDetails(roleItem);
    roleItem.hidden = false;
    roleItem.setAttribute("aria-expanded", "false");
    roleItem.classList.remove("is-open");
    details.forEach((detail) => {
      detail.hidden = true;
      const settingToggle = detail.querySelector(".setting-toggle");
      const settingBody = detail.querySelector(".setting-body");
      if (settingToggle && settingBody) {
        settingToggle.setAttribute("aria-expanded", "false");
        settingToggle.classList.remove("is-open");
        settingBody.hidden = true;
      }
    });
  }

  function searchRoles() {
    const query = roleSearchInput.value.trim().toLocaleLowerCase();
    roleSearchClear.hidden = !query;

    roleItems.forEach((roleItem) => {
      const details = getRoleDetails(roleItem);
      if (!query) {
        resetRole(roleItem);
        return;
      }

      const matches = [roleItem, ...details].some((element) =>
        element.textContent.toLocaleLowerCase().includes(query)
      );
      roleItem.hidden = !matches;

      if (matches) {
        roleItem.setAttribute("aria-expanded", "true");
        roleItem.classList.add("is-open");
        details.forEach((detail) => {
          detail.hidden = false;
          if (
            detail.classList.contains("role-settings") &&
            detail.textContent.toLocaleLowerCase().includes(query)
          ) {
            const settingToggle = detail.querySelector(".setting-toggle");
            const settingBody = detail.querySelector(".setting-body");
            if (settingToggle && settingBody) {
              settingToggle.setAttribute("aria-expanded", "true");
              settingToggle.classList.add("is-open");
              settingBody.hidden = false;
            }
          }
        });
      } else {
        roleItem.setAttribute("aria-expanded", "false");
        roleItem.classList.remove("is-open");
        details.forEach((detail) => {
          detail.hidden = true;
        });
      }
    });
  }

  roleSearchInput.addEventListener("input", searchRoles);
  roleSearchClear.addEventListener("click", () => {
    roleSearchInput.value = "";
    roleSearchInput.focus();
    searchRoles();
  });
}
