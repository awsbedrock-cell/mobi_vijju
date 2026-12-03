(function () {
    'use strict';
    function filename(href) {
        try { return decodeURIComponent(new URL(href, window.location.href).pathname.split('/').pop() || 'index.html').toLowerCase(); }
        catch (_) { return ''; }
    }
    function selectCurrentPage() {
        var menu = document.querySelector('#navbar-menu-list .navbar-nav-menu');
        var home = document.getElementById('collapseMain');
        if (!menu || !home) return;
        var current = filename(window.location.href);
        var links = Array.from(menu.querySelectorAll('a.nav-link[href]'));
        var match = function (link) { var href = link.getAttribute('href'); return href && !href.startsWith('#') && !/^(javascript:|mailto:|tel:)/i.test(href) && filename(href) === current; };
        var selected = Array.from(home.querySelectorAll('a.nav-link[href]')).find(match);
        if (!selected) {
            var other = links.find(match);
            var list = home.querySelector('.nav-menu-sub');
            if (list) {
                var item = document.createElement('li');
                if (other) selected = other.cloneNode(true);
                else {
                    selected = document.createElement('a');
                    selected.className = 'nav-link';
                    selected.setAttribute('href', current);
                    var icon = document.createElement('span');
                    icon.className = 'icons';
                    var glyph = document.createElement('i');
                    glyph.className = 'ri-file-list-line';
                    icon.appendChild(glyph);
                    selected.appendChild(icon);
                    var title = document.createElement('span');
                    title.textContent = document.title.split('|')[0].trim() || 'Current page';
                    selected.appendChild(title);
                }
                selected.removeAttribute('id');
                selected.querySelectorAll('[id]').forEach(function (element) { element.removeAttribute('id'); });
                item.appendChild(selected);
                list.appendChild(item);
            }
        }
        menu.querySelectorAll('a.nav-link').forEach(function (link) {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        });
        menu.querySelectorAll(':scope > li.nav-item > .collapse').forEach(function (panel) {
            var open = panel === home;
            panel.classList.toggle('show', open);
            var trigger = panel.parentElement.querySelector(':scope > a.nav-link');
            if (trigger) {
                trigger.classList.toggle('active', open);
                trigger.classList.toggle('collapsed', !open);
                trigger.setAttribute('aria-expanded', String(open));
            }
        });
        if (selected) {
            selected.classList.add('active');
            selected.classList.remove('collapsed');
            selected.setAttribute('aria-current', 'page');
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', selectCurrentPage);
    else selectCurrentPage();
    window.addEventListener('load', selectCurrentPage, { once: true });
})();
