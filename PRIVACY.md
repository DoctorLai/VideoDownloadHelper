# Privacy Policy

_Last updated: 2026-12-28_

**Simple Video Download Helper** ("the extension") is a browser extension that
helps you find and download videos from supported websites. This document
explains what data the extension accesses and how it is used.

## Summary

- The extension runs **locally in your browser**.
- It does **not** collect, store, or transmit your personal data to the
  developer, except for the requests to the developer's servers described below.
- It does **not** include analytics or tracking. The popup shows links to hosting
  offers and donation pages, which open only when you click them.

The separate [tutorial site](#tutorial-site) does use Google Analytics.

## Data the Extension Accesses

To do its job, the extension needs to read the content of the page you are
viewing and use a small number of browser capabilities. These are declared in
[`manifest.json`](video-url-parser/manifest.json):

| Permission     | Why it is needed                                                            |
| -------------- | --------------------------------------------------------------------------- |
| `activeTab`    | To read the current page so it can detect downloadable media URLs.          |
| `scripting`    | To run the parser (content script) on the page you are viewing.             |
| `downloads`    | To save a detected video/audio/image using the browser's download manager.  |
| `contextMenus` | To provide right-click "download" and "find videos" menu entries.           |
| `storage`      | To remember your settings (such as UI language, dark mode and API key).     |

The extension parses page content **on your device**. It can automatically
[fetch playlists and embedded players](#automatic-requests) to find media URLs.
Copying a URL puts it on your clipboard.

## Stored Settings

The extension uses the browser's extension storage (`chrome.storage.sync`) to
keep your preferences, for example:

- Selected UI language.
- Dark mode preference.
- An optional VIP/remote-parser API key, **if you choose to enter one**.
- The last `.m3u8` playlist address you entered.

If browser sync is turned on, your browser also copies these settings to your
other signed-in devices. They are not sent to the developer, except that the API
key is sent with requests to the remote parser described below.

## Optional Remote Parser (VIP)

If you save a VIP API key, opening the popup on a supported page sends the key
and the page URL to `https://video.justyy.workers.dev/api/video/` to look for
media URLs. Without a key, the extension does not call this API.

The other `host_permissions` entry, `https://uploadbeta.com/api/*`, covers the
sample playlist offered by the **.m3u8** button.

## Automatic Requests

When you open the popup, the extension can also contact:

- GitHub, for the list of tested websites.
- The websites that host a page's playlists and embedded players, to find the
  videos in them.
- On one supported site, the developer's server `str.justyy.workers.dev`, to ask
  where that site hosts its videos. The server can see your IP address and which
  site you are on.

## Third-Party Websites

With or without a VIP key, clicking **Find videos on this page** in the
right-click menu or the `weibomiaopai.com` link in the popup opens the web
version and sends it the page URL.

When you download a file, your browser connects directly to the website hosting
that file. Those websites have their own privacy policies, which are outside the
control of this extension.

## Tutorial Site

The [tutorial](https://doctorlai.github.io/VideoDownloadHelper/) is a static page on
GitHub Pages, separate from the extension. GitHub handles requests under its
[privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
The page also loads Google Analytics. It loads Google AdSense only while ads are
turned on, and its footer then says so. Each service receives your IP address,
browser details, and the page address:

- **Google Analytics** uses cookies to count visits. Opt out with the
  [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout).
- **Google AdSense** shows ads. Third-party vendors, including Google, use
  cookies to serve ads based on your prior visits to this and other websites.
  Google's advertising cookies enable it and its partners to serve ads based on
  those visits. Opt out of personalized advertising in
  [Google Ads Settings](https://adssettings.google.com/), or opt out of some
  third-party vendors' use of these cookies at
  [www.aboutads.info](https://www.aboutads.info/choices/).

See
[how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).

## Children's Privacy

The extension is not directed at children and does not knowingly collect any
personal information from anyone.

## Changes to This Policy

We may update this policy from time to time. Material changes will be reflected
by updating the "Last updated" date at the top of this document.

## Contact

If you have questions about this privacy policy, please open an issue at
<https://github.com/DoctorLai/VideoDownloadHelper/issues> or contact the
maintainer at **dr.zhihua.lai@gmail.com**.
