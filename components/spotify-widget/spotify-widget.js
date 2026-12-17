// Spotify widget — fetches the normalized payload from the Netlify Function
// (/api/spotify) and renders a small "listening habits" panel in the About
// section: the current track (when something is playing), the three most
// recently played tracks and a link to Connor's Spotify profile.
//
// The panel ships `hidden` in the markup and is only revealed when the API
// answers with at least one track. Any failure — missing env vars (503),
// upstream errors (502), local dev without `netlify dev`, an empty listening
// history — leaves the panel hidden, which doubles as the feature flag:
// unset the env vars and the widget silently disappears from the site.
(function () {
  'use strict';

  const ENDPOINT = '/api/spotify';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Dynamically added images don't pass through the loading screen's
  // is-loaded tagging, so the widget tags its own (style.css keeps untagged
  // images invisible).
  function trackImage(className, track, size) {
    const img = el('img', className);
    img.width = img.height = size;
    img.loading = 'lazy';
    img.decoding = 'async';
    // Album name makes a better alt than the track title: the title is read
    // out again right next to the image, so repeating it would be noise.
    img.alt = track.album ? track.album + ' album art' : 'Album art';
    const done = () => img.classList.add('is-loaded');
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
    img.src = track.albumArt;
    return img;
  }

  function equalizer() {
    const eq = el('span', 'spotify-widget__eq');
    eq.setAttribute('aria-hidden', 'true');
    eq.append(el('span'), el('span'), el('span'));
    return eq;
  }

  function meta(labelText, title, artist, big) {
    const wrap = el('span', 'spotify-widget__meta');
    if (labelText) {
      const label = el('span', 'spotify-widget__label');
      label.append(equalizer(), el('span', 'spotify-widget__label-text', labelText));
      wrap.append(label);
    }
    const titleEl = el('span', big ? 'spotify-widget__title' : 'spotify-widget__track-title', title);
    titleEl.title = title;
    const artistEl = el('span', big ? 'spotify-widget__artist' : 'spotify-widget__track-artist', artist);
    artistEl.title = artist;
    wrap.append(titleEl, artistEl);
    return wrap;
  }

  function trackLink(url, className) {
    const a = el('a', className);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  function trackId(url) {
    try {
      const parts = new URL(url).pathname.split('/').filter(Boolean);
      return parts[0] === 'track' ? parts[1] : '';
    } catch {
      return '';
    }
  }

  function spotifyEmbed(track) {
    const id = trackId(track.url);
    if (!id) return null;

    const frame = el('iframe', 'spotify-widget__embed');
    frame.src = `https://open.spotify.com/embed/track/${encodeURIComponent(id)}?utm_source=generator&theme=0`;
    frame.title = `Play ${track.title} on Spotify`;
    frame.loading = 'lazy';
    frame.setAttribute('frameborder', '0');
    frame.setAttribute('allow', 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture');
    frame.setAttribute('allowfullscreen', '');
    return frame;
  }

  function openEmbed(panel, track) {
    const existing = panel.querySelector('.spotify-widget__embed-panel');
    if (existing) existing.remove();

    const frame = spotifyEmbed(track);
    if (!frame) return;

    const embedPanel = el('div', 'spotify-widget__embed-panel');
    const close = el('button', 'spotify-widget__embed-close', 'Close player');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close Spotify player');
    close.addEventListener('click', () => {
      embedPanel.remove();
      panel.classList.remove('spotify-widget--has-embed');
    });
    embedPanel.append(close, frame);
    panel.append(embedPanel);
    panel.classList.add('spotify-widget--has-embed');
    requestAnimationFrame(() => embedPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  }

  function playButton(panel, track) {
    const button = el('button', 'spotify-widget__play');
    button.type = 'button';
    button.setAttribute('aria-label', `Play ${track.title} in Spotify`);
    button.title = 'Play in Spotify';
    const icon = document.createElement('ion-icon');
    icon.setAttribute('name', 'play');
    icon.setAttribute('aria-hidden', 'true');
    button.append(icon);
    button.addEventListener('click', () => openEmbed(panel, track));

    return button;
  }

  function render(panel, data) {
    panel.textContent = '';
    panel.classList.toggle('spotify-widget--playing', Boolean(data.current));

    const featured = data.current || data.recent[0] || null;
    const recent = data.current ? data.recent : data.recent.slice(1);

    if (featured) {
      const hero = el('div', 'spotify-widget__hero');
      const cover = el('span', 'spotify-widget__cover');
      cover.append(trackImage('spotify-widget__art', featured, 52));
      cover.append(playButton(panel, featured));
      const heroLink = trackLink(featured.url, 'spotify-widget__hero-link');
      heroLink.append(meta(data.current ? 'Now playing' : 'Last played', featured.title, featured.artist, true));
      hero.append(cover, heroLink);
      panel.append(hero, el('p', 'spotify-widget__heading', 'Recently played'));
    } else {
      const label = el('p', 'spotify-widget__label spotify-widget__heading');
      label.append(equalizer(), el('span', 'spotify-widget__label-text', 'Recently played'));
      panel.append(label);
    }

    if (recent.length) {
      const list = el('ul', 'spotify-widget__list');
      for (const track of recent) {
        const item = el('li');
        const link = trackLink(track.url, 'spotify-widget__track');
        link.append(
          trackImage('spotify-widget__thumb', track, 40),
          meta(null, track.title, track.artist, false)
        );
        item.append(link);
        list.append(item);
      }
      panel.append(list);
    }

    if (data.profileUrl) {
      const profile = trackLink(data.profileUrl, 'spotify-widget__profile');
      profile.append(el('span', null, 'More on my Spotify'));
      const icon = document.createElement('ion-icon');
      icon.setAttribute('name', 'arrow-up-right-outline');
      icon.setAttribute('aria-hidden', 'true');
      profile.append(icon);
      panel.append(profile);
    }

    panel.hidden = false;
    requestAnimationFrame(() => panel.classList.add('is-visible'));
  }

  async function init() {
    const panel = document.querySelector('.spotify-widget');
    if (!panel) return;

    try {
      const res = await fetch(ENDPOINT, { headers: { Accept: 'application/json' } });
      if (!res.ok) return; // 503 not configured / 502 upstream — stay hidden

      const data = await res.json();
      const recent = (data.recent || []).filter((t) => t && t.title && t.url);
      const current = data.current && data.current.title && data.current.url
        ? data.current
        : null;
      if (!current && recent.length === 0) return; // nothing to show

      render(panel, { current, recent, profileUrl: data.profileUrl });
    } catch (error) {
      // Network failure or non-JSON response — leave the panel hidden.
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
