let sudahKonfirmasi = false;

const menu = document.querySelectorAll("a[data-konfirmasi]");

menu.forEach(function (link) {
  link.addEventListener("click", function (e) {
    if (confirm(link.dataset.konfirmasi)) {
      sudahKonfirmasi = true;
    } else {
      e.preventDefault();
    }
  });
});

window.addEventListener("beforeunload", function (e) {
  if (sudahKonfirmasi) return;
  e.preventDefault();
  e.returnValue = "";
});