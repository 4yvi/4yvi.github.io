(function () {
	var root = document.documentElement;
	var meta = {
		en: {
			title: 'Aleksei Trofimov - Solutions Architect, Team Lead, Go Engineer',
			description: 'Solutions Architect, Team Lead and Go Engineer with 13 years in IT. Architecture governance, internal engineering platform, monolith decomposition, M&A integration.'
		},
		ru: {
			title: 'Алексей Трофимов - Solutions Architect, Team Lead, Go-разработчик',
			description: 'Solutions Architect, Team Lead и Go-разработчик, 13 лет в IT. Архитектурное управление, инженерная платформа, распил монолита, интеграция при M&A.'
		}
	};

	function setLang(lang) {
		root.setAttribute('lang', lang);
		root.setAttribute('data-lang', lang);
		document.title = meta[lang].title;
		document.querySelector('meta[name="description"]').setAttribute('content', meta[lang].description);
	}

	// EN by default. RU only if the visitor switched to it earlier.
	var saved = null;
	try { saved = localStorage.getItem('lang'); } catch (e) {}
	if (saved === 'ru') setLang('ru');

	var links = document.querySelectorAll('.lang-switch button');
	for (var i = 0; i < links.length; i++) {
		links[i].addEventListener('click', function () {
			var lang = this.getAttribute('data-set-lang');
			setLang(lang);
			try { localStorage.setItem('lang', lang); } catch (e) {}
		});
	}

	// Underline the menu item of the block currently on screen.
	var nav = document.querySelectorAll('.topbar nav a');
	function spy() {
		var line = window.innerHeight * 0.4;
		var atEnd = window.innerHeight + window.pageYOffset >= root.scrollHeight - 2;
		var current = null;
		for (var k = 0; k < nav.length; k++) {
			var block = document.querySelector(nav[k].getAttribute('href'));
			if (atEnd || block.getBoundingClientRect().top <= line) current = nav[k];
		}
		for (var n = 0; n < nav.length; n++) {
			nav[n].classList.toggle('active', nav[n] === current);
			if (nav[n] === current) nav[n].setAttribute('aria-current', 'true');
			else nav[n].removeAttribute('aria-current');
		}
	}
	window.addEventListener('scroll', spy, { passive: true });
	window.addEventListener('resize', spy);
	spy();

	var years = document.querySelectorAll('.year');
	for (var j = 0; j < years.length; j++) years[j].textContent = new Date().getFullYear();
})();
