function updateThemeButtons() {
    const dark = document.body.classList.contains('dark');
    document.querySelectorAll('.theme-toggle').forEach(function(button) {
        button.textContent = dark ? 'Lichte modus' : 'Donkere modus';
        button.setAttribute('aria-pressed', dark ? 'true' : 'false');
    });
}

function darkMode() {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    updateThemeButtons();
}

function addTimeGreeting() {
    const main = document.querySelector('main');
    if (!main || document.querySelector('.time-greeting')) {
        return;
    }

    const hour = new Date().getHours();
    let greeting;

    if (hour >= 6 && hour < 12) {
        greeting = 'Goedemorgen';
    } else if (hour >= 12 && hour < 18) {
        greeting = 'Goedemiddag';
    } else if (hour >= 18 && hour < 23) {
        greeting = 'Goedeavond';
    } else {
        greeting = 'Goedenacht';
    }

    const message = document.createElement('div');
    message.className = 'time-greeting';
    message.setAttribute('role', 'status');
    message.textContent = greeting + '! Welkom op mijn portfolio.';
    main.insertBefore(message, main.firstChild);
}

function setupNavigation() {
    document.querySelectorAll('.navbar').forEach(function(navbar) {
        let hamburger = navbar.querySelector('.hamburger');

        if (!hamburger) {
            hamburger = document.createElement('button');
            hamburger.type = 'button';
            hamburger.className = 'hamburger';
            hamburger.setAttribute('aria-label', 'Menu openen');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.innerHTML = '<span></span><span></span><span></span>';
            navbar.insertBefore(hamburger, navbar.querySelector('.nav-links'));
        }

        hamburger.addEventListener('click', function() {
            const links = navbar.querySelector('.nav-links');
            if (!links) {
                return;
            }

            const isOpen = links.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            hamburger.setAttribute('aria-label', isOpen ? 'Menu sluiten' : 'Menu openen');
        });
    });
}

function setupProjectCountdown() {
    const main = document.querySelector('main');
    const path = window.location.pathname;
    const isHome = path.endsWith('/index.html') || path.endsWith('/') || path.endsWith('portfolio');

    if (!main || !isHome || document.querySelector('.project-countdown')) {
        return;
    }

    const countdown = document.createElement('section');
    countdown.className = 'project-countdown';
    countdown.setAttribute('aria-label', 'Countdown tot de inleverdatum');
    countdown.setAttribute('role', 'timer');
    countdown.setAttribute('aria-live', 'polite');
    countdown.innerHTML = `
        <h2>Countdown tot de inleverdatum</h2>
        <p>Inleveren op 15 december om 12:00 uur 's nachts</p>
        <div class="countdown-values">
            <div><strong id="countdown-days">0</strong><span>Dagen</span></div>
            <div><strong id="countdown-hours">0</strong><span>Uren</span></div>
            <div><strong id="countdown-minutes">0</strong><span>Minuten</span></div>
            <div><strong id="countdown-seconds">0</strong><span>Seconden</span></div>
        </div>
    `;
    main.insertBefore(countdown, main.firstChild);

    let countdownInterval;

    function updateCountdown() {
        const now = new Date();
        const deadline = new Date(2026, 11, 15, 0, 0, 0);
        const remaining = Math.max(0, deadline.getTime() - now.getTime());

        if (remaining === 0) {
            countdown.querySelector('.countdown-values').innerHTML = '<strong>De inleverdatum is bereikt.</strong>';
            window.clearInterval(countdownInterval);
            return;
        }

        const totalSeconds = Math.floor(remaining / 1000);
        document.getElementById('countdown-days').textContent = Math.floor(totalSeconds / 86400);
        document.getElementById('countdown-hours').textContent = Math.floor((totalSeconds % 86400) / 3600);
        document.getElementById('countdown-minutes').textContent = Math.floor((totalSeconds % 3600) / 60);
        document.getElementById('countdown-seconds').textContent = totalSeconds % 60;
    }

    updateCountdown();
    countdownInterval = window.setInterval(updateCountdown, 1000);
}

window.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark');
    }

    updateThemeButtons();
    setupNavigation();
    addTimeGreeting();
    setupProjectCountdown();

    document.querySelectorAll('.theme-toggle').forEach(function(button) {
        button.addEventListener('click', darkMode);
    });

    const bestaandeBanner = document.querySelector('.cookie-banner');
    if (bestaandeBanner) {
        bestaandeBanner.remove();
    }

    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie toestemming');
    banner.innerHTML = `
        <h1>Cookie Toestemming</h1>
        <p>Deze website gebruikt cookies om uw voorkeuren te onthouden.</p>
        <div class="cookie-actions">
            <button type="button" class="cookie-decline">Weigeren</button>
            <button type="button" class="cookie-accept">Accepteren</button>
        </div>
    `;
    document.body.appendChild(banner);

    banner.querySelector('.cookie-accept').addEventListener('click', function() {
        localStorage.setItem('cookiesAccepted', 'true');
        banner.remove();
    });

    banner.querySelector('.cookie-decline').addEventListener('click', function() {
        localStorage.setItem('cookiesAccepted', 'false');
        banner.remove();
    });
});