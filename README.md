# Apple Music - Open links in Music app

A userscript that sends Apple Music links to the Music app and closes the browser tab. It only redirects albums, songs, playlists, artists, music videos and stations, so you can still browse music.apple.com normally.

## Install

You need a userscript manager like [Violentmonkey](https://violentmonkey.github.io/) or Tampermonkey. Then install it from [Greasy Fork](https://greasyfork.org/scripts/611416) or open the [raw script](https://github.com/sudoShiba/apple-music-open-in-app/raw/main/apple-music-open-in-app.user.js). Your browser will ask if it can open Music the first time. Tell it to always allow that, or the tab won't close by itself.

## Settings

Open any music.apple.com page and click the Violentmonkey (or Tampermonkey) icon. From its menu you can turn closing the tab on or off and change how long it waits before closing. The settings stay when the script updates.

The redirect only happens when a page loads from scratch. Clicking through the website itself won't open the app.

## Credits

Based on [Apple Music - Open Apple Music links in desktop app](https://greasyfork.org/scripts/555333) by notmayo (MIT).
