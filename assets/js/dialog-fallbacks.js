const supportsCommands = "commandForElement" in HTMLButtonElement.prototype;
const supportsLightDismiss = "closedBy" in HTMLDialogElement.prototype;

function runCommand({ currentTarget }) {
  const dialog = document.getElementById(currentTarget.getAttribute("commandfor"));
  if (currentTarget.getAttribute("command") === "close") return dialog.close();
  dialog.showModal();
}

function closeFromBackdrop({ target, currentTarget }) {
  if (target === currentTarget) currentTarget.close();
}

if (!supportsCommands) {
  document.querySelectorAll("button[commandfor]").forEach((button) => button.addEventListener("click", runCommand));
}

if (!supportsLightDismiss) {
  document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", closeFromBackdrop));
}
