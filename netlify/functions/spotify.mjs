// Spotify "listening habits" endpoint for the About-section widget.
//
// All Spotify calls stay server-side because they need the client secret and a
// long-lived refresh token. The browser only ever sees the small normalized
// JSON shape returned here: the current track (if any), the three most
// recently played tracks and the owner's public profile URL.
//
// Required env vars (set in the Netlify dashboard, never committed):
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN
// Required scopes on the refresh token:
//   user-read-currently-playing, user-read-recently-played, user-read-private

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_URL = "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_URL =
  "https://api.spotify.com/v1/me/player/recently-played?limit=3";
const PROFILE_URL = "https://api.spotify.com/v1/me";

const JSON_HEADERS = {
  "Content-Type": "application/json",
  // Cache at the CDN edge so busy page loads don't hammer Spotify's rate limits.
  "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
};

function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

// Reduce a Spotify track object to the only fields the widget needs.
function normalizeTrack(track) {
  return {
    title: track.name,
    artist: (track.artists || []).map((a) => a.name).join(", "),
    album: track.album ? track.album.name : "",
    // 300x300 art is plenty for a thumbnail; fall back to whatever exists.
    albumArt:
      track.album && track.album.images && track.album.images.length
        ? (track.album.images.find((img) => img.width === 300) ||
            track.album.images[0]).url
        : "",
    url: track.external_urls ? track.external_urls.spotify : "",
  };
}

// The public profile URL powers the widget's "view profile" button. It's a
// nice-to-have: if the /me call fails (e.g. the token predates the
// user-read-private scope) the widget simply hides the button.
async function getProfileUrl(authHeaders) {
  try {
    const res = await fetch(PROFILE_URL, { headers: authHeaders });
    if (!res.ok) return null;
    const me = await res.json();
    return me.external_urls && me.external_urls.spotify
      ? me.external_urls.spotify
      : null;
  } catch {
    return null;
  }
}

async function getAccessToken(clientId, clientSecret, refreshToken) {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
  });

  if (!res.ok) {
    throw new Error(`Spotify token exchange failed with ${res.status}`);
  }

  const data = await res.json();
  if (!data.access_token) {
    throw new Error("Spotify token exchange returned no access_token");
  }
  return data.access_token;
}

export default async () => {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return jsonResponse(503, {
      isPlaying: false,
      error: "Spotify not configured",
    });
  }

  try {
    const accessToken = await getAccessToken(clientId, clientSecret, refreshToken);
    const authHeaders = { Authorization: `Bearer ${accessToken}` };

    // Currently playing. A 204 means nothing is on; ads and podcast episodes
    // come back without a usable `item`, so both just leave `current` null.
    let current = null;
    const nowPlayingRes = await fetch(NOW_PLAYING_URL, { headers: authHeaders });
    if (nowPlayingRes.status === 200) {
      const data = await nowPlayingRes.json();
      if (data.is_playing === true && data.item && data.item.type === "track") {
        current = normalizeTrack(data.item);
      }
    } else if (nowPlayingRes.status !== 204) {
      throw new Error(`Spotify currently-playing failed with ${nowPlayingRes.status}`);
    }

    // The three most recently played tracks, plus the profile URL. The
    // profile call is allowed to fail quietly; the rest is required.
    const [recentRes, profileUrl] = await Promise.all([
      fetch(RECENTLY_PLAYED_URL, { headers: authHeaders }),
      getProfileUrl(authHeaders),
    ]);
    if (!recentRes.ok) {
      throw new Error(`Spotify recently-played failed with ${recentRes.status}`);
    }
    const recentData = await recentRes.json();
    const recent = (recentData.items || [])
      .map((item) => item && item.track)
      .filter((track) => track && track.type !== "episode")
      .map(normalizeTrack);

    if (!current && recent.length === 0) {
      return jsonResponse(200, { isPlaying: false, current: null, recent: [], profileUrl });
    }
    return jsonResponse(200, {
      isPlaying: current !== null,
      current,
      recent,
      profileUrl,
    });
  } catch (error) {
    // Log for Netlify's function logs, but keep the client response clean —
    // no secrets, request details or stack traces leave the server.
    console.error("Spotify function error:", error.message);
    return jsonResponse(502, { isPlaying: false, error: "Spotify upstream error" });
  }
};

export const config = { path: "/api/spotify" };
