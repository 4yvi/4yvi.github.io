(function () {
	// Without this script, or without <dialog>, the buttons are plain links to the video files.
	var player = document.getElementById('player');
	if (!player || !player.showModal) return;
	var video = player.querySelector('video');
	var close = player.querySelector('.player-close');

	document.addEventListener('click', function (event) {
		var link = event.target.closest && event.target.closest('a.watch');
		if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		close.setAttribute('aria-label', document.documentElement.lang === 'ru' ? 'Закрыть' : 'Close');
		player.setAttribute('aria-label', link.dataset.title);
		video.poster = link.dataset.poster;
		video.src = link.href;
		player.showModal();
		var started = video.play();
		// Closed before it could start, or the browser wants another click: the controls are there.
		if (started) started.catch(function () {});
	});

	close.addEventListener('click', function () { player.close(); });
	// The dialog is as large as the video, so a click on the dialog itself is a click on the dimmed page.
	player.addEventListener('click', function (event) { if (event.target === player) player.close(); });
	// Esc ends here too. Dropping the source stops the sound and the download.
	player.addEventListener('close', function () {
		video.pause();
		video.removeAttribute('src');
		video.load();
	});
})();
