// ==UserScript==
// @name         Apple Music - Open links in Music app
// @namespace    https://github.com/sudoShiba/apple-music-open-in-app
// @description  Open Apple Music albums, songs, playlists and artists in the Music app instead of the browser
// @version      1.3
// @license      MIT
// @author       sudoShiba (based on the script by notmayo)
// @homepageURL  https://github.com/sudoShiba/apple-music-open-in-app
// @match        *://music.apple.com/*
// @run-at       document-start
// @noframes
// @grant        window.close
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

// Based on https://greasyfork.org/scripts/555333 by notmayo (MIT)

(function () {
  'use strict';

  const closeTab = GM_getValue('closeTab', true);
  const closeDelayMs = GM_getValue('closeDelayMs', 1500);

  GM_registerMenuCommand(`Close tab after opening: ${closeTab ? 'on' : 'off'}`, () => {
    GM_setValue('closeTab', !closeTab);
    location.reload();
  });

  GM_registerMenuCommand(`Close delay: ${closeDelayMs} ms`, () => {
    const value = parseInt(prompt('Delay before closing the tab (ms):', closeDelayMs), 10);
    if (value >= 0) {
      GM_setValue('closeDelayMs', value);
      location.reload();
    }
  });

  const url = new URL(location.href);

  if (!/^\/[a-z]{2}\/(album|song|playlist|artist|music-video|station)\//i.test(url.pathname)) return;

  const track = url.searchParams.get('i');
  const uri = `itmss://music.apple.com${url.pathname}${track ? `?i=${track}` : ''}`;

  location.replace(uri);
  if (closeTab) setTimeout(() => window.close(), closeDelayMs);
})();
