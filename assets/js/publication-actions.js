/* Shared publication controls for Home and Publications. */
document.addEventListener("click", function (event) {
  var toggle = event.target.closest(".pub-bib-toggle");
  if (toggle) {
    var box = document.getElementById(toggle.getAttribute("data-target"));
    if (!box) return;
    var open = box.hidden;
    box.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.classList.toggle("is-active", open);
    return;
  }

  var copyButton = event.target.closest(".pub-copy-btn");
  if (!copyButton) return;
  var code = document.getElementById(copyButton.getAttribute("data-copy-from"));
  if (!code) return;
  if (!navigator.clipboard) {
    var range = document.createRange();
    range.selectNodeContents(code);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    return;
  }
  navigator.clipboard.writeText(code.textContent).then(function () {
    copyButton.textContent = "Copied!";
    copyButton.classList.add("is-copied");
    setTimeout(function () {
      copyButton.textContent = "Copy";
      copyButton.classList.remove("is-copied");
    }, 1600);
  }).catch(function () {
    var range = document.createRange();
    range.selectNodeContents(code);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  });
});
