// The YouTube player loads only after a click. Without JavaScript the picture is a plain link to the video.
document.addEventListener("click", function (e) {
  var a = e.target.closest("a[data-yt]");
  if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  var f = document.createElement("iframe");
  f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.yt + "?rel=0&autoplay=1";
  f.title = a.dataset.title;
  f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  f.referrerPolicy = "strict-origin-when-cross-origin";
  a.replaceWith(f);
  f.focus();
});
