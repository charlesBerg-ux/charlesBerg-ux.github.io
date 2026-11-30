/* Opens a picture link (a.zoom) in an overlay on the page instead of a new page.
 *
 * Without this script, each link still opens the full image on its own.
 * The overlay is a native <dialog>, so Escape closes it and keyboard focus stays
 * inside it. Clicking outside the picture or on "Close" also closes it, and
 * focus goes back to the picture link that opened it.
 */
(function () {
  var links = document.querySelectorAll('a.zoom');
  if (!links.length || typeof HTMLDialogElement !== 'function') return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Full-size image');
  dialog.innerHTML =
    '<button type="button" class="lightbox-close">Close <span aria-hidden="true">&times;</span></button>';
  // The picture element gets its address each time the overlay opens.
  var big = document.createElement('img');
  dialog.appendChild(big);
  document.body.appendChild(dialog);

  var closeBtn = dialog.querySelector('.lightbox-close');
  var opener = null;

  function close() { dialog.close(); }

  closeBtn.addEventListener('click', close);
  // A click on the dark area around the picture closes the overlay.
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) close();
  });
  dialog.addEventListener('close', function () {
    big.removeAttribute('src');
    if (opener) opener.focus();
  });

  Array.prototype.forEach.call(links, function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // let "open in new tab" work
      e.preventDefault();
      var thumb = link.querySelector('img');
      opener = link;
      big.src = link.href;
      big.alt = thumb ? thumb.alt : '';
      dialog.showModal();
      closeBtn.focus();
    });
  });
})();
