// Spotify widget — fetches the normalized track payload from the Netlify
// Function (/api/spotify) and fills in the card in the About section.
//
// The card ships `hidden` in the markup and is only revealed when the API
// answers with a real track. Any failure — missing env vars (503), upstream
// errors (502), local dev without `netlify dev`, an empty listening history —
// leaves the card hidden, which doubles as the feature flag: unset the env
// vars and the widget silently disappears from the site.
(function () {
  'use strict';

  const ENDPOINT = '/api/spotify';

  function showWidget(card, track) {
    const art = card.querySelector('.spotify-widget__art');
    const label = card.querySelector('.spotify-widget__label-text');
    const title = card.querySelector('.spotify-widget__title');
    const artist = card.querySelector('.spotify-widget__artist');

    card.href = track.url;
    card.classList.toggle('spotify-widget--playing', track.isPlaying);

    art.src = track.albumArt;
    // Album name makes a better alt than the track title: the title is read
    // out again right next to the image, so repeating it would be noise.
    art.alt = track.album ? track.album + ' album art' : 'Album art';

    label.textContent = track.isPlaying ? 'Now playing' : 'Last played';
    title.textContent = track.title;
    title.title = track.title;
    artist.textContent = track.artist;
    artist.title = track.artist;

    card.hidden = false;
  }

  async function init() {
    const card = document.querySelector('.spotify-widget');
    if (!card) return;

    try {
      const res = await fetch(ENDPOINT, { headers: { Accept: 'application/json' } });
      if (!res.ok) return; // 503 not configured / 502 upstream — stay hidden

      const track = await res.json();
      if (!track || !track.title || !track.url) return; // nothing to show

      showWidget(card, track);
    } catch (error) {
      // Network failure or non-JSON response — leave the card hidden.
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
