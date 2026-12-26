const copyButton = document.querySelector(".actions button");
const feedback = document.querySelector('[role="status"]');
const address = document.querySelector("article a[href^='mailto:']").textContent;
const english = document.documentElement.lang === "en";

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    copyButton.disabled = true;
    feedback.textContent = "";
    try {
      await navigator.clipboard.writeText(address);
      feedback.textContent = english ? "Address copied" : "Dirección copiada";
    } catch (error) {
      console.error(error);
      feedback.textContent = english
        ? "Select the email address above and copy it manually."
        : "Selecciona la dirección de arriba y cópiala manualmente.";
    } finally {
      copyButton.disabled = false;
    }
  });
}
