// ==UserScript==
// @name         Apple Music - Open links in Music app
// @namespace    https://github.com/sudoShiba/apple-music-open-in-app
// @description  Open Apple Music albums, songs, playlists and artists in the Music app instead of the browser
// @version      1.2
// @license      MIT
// @author       sudoShiba (based on the script by notmayo)
// @homepageURL  https://github.com/sudoShiba/apple-music-open-in-app
// @match        *://music.apple.com/*
// @run-at       document-start
// @noframes
// @grant        window.close
// ==/UserScript==

// Based on https://greasyfork.org/scripts/555333 by notmayo (MIT)

const CLOSE_TAB = true;
const CLOSE_DELAY_MS = 1500;

(function () {
  'use strict';

  const url = new URL(location.href);

  if (!/^\/[a-z]{2}\/(album|song|playlist|artist|music-video|station)\//i.test(url.pathname)) return;

  const track = url.searchParams.get('i');
  const uri = `itmss://music.apple.com${url.pathname}${track ? `?i=${track}` : ''}`;

  location.replace(uri);
  if (CLOSE_TAB) setTimeout(() => window.close(), CLOSE_DELAY_MS);
})();
