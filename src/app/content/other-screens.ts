import type { WikiPage } from '../core/wiki.model';

/**
 * The phone beside another screen, and the screens that are not Android.
 *
 * In a file of its own because these four pages change together: what a phone can do for a
 * screen depends on which screen it is, and a sentence about one of them is usually a sentence
 * about its neighbour too.
 *
 * **What has been tried is said on every page.** The desktop, LG and Samsung are previews, and a
 * reader deciding whether to spend an evening on developer mode deserves to know whether anybody
 * has got to the end of it.
 */

export const SET_UP_FROM_PHONE: WikiPage = {
  slug: 'set-up-from-your-phone',
  title: 'Setting up from your phone',
  summary:
    'Scan a QR code and type your playlist on the phone instead of with the remote. No server, and no app to install.',
  sections: [
    {
      id: 'how',
      title: 'How to use it',
      html: `
<p>An Xtream account is a server address, a username and a password, and a Movie Database key is
thirty-two characters more. With a remote that is the worst minute this app has. So let the phone do
the typing:</p>
<ol>
  <li>Put the phone on the same Wi-Fi or home network as the television or the computer.</li>
  <li>On a first launch press <strong>Use your phone</strong>. Later, it is
    <strong>Add one from your phone</strong> in the list of playlists, in Settings.</li>
  <li>Point the phone's camera at the code and open the link.</li>
  <li>Fill the page in and press Save. The screen carries on by itself.</li>
</ol>
<p>Any phone with a browser will do, and nothing is installed on it. Typing with the remote is on the
same screen, for a home where the phone cannot reach the set.</p>
<table>
  <thead><tr><th>Quiblo on</th><th>The QR code</th></tr></thead>
  <tbody>
    <tr><td>Android TV and Google TV</td><td>Yes</td></tr>
    <tr><td>Windows, macOS and Linux</td><td>Yes</td></tr>
    <tr><td>LG</td><td>No. Type with <a href="/wiki/quiblo-remote">Quiblo Remote</a> instead</td></tr>
    <tr><td>Samsung</td><td>No. The phone can be a <a href="/wiki/quiblo-remote#keyboard">Bluetooth keyboard</a></td></tr>
  </tbody>
</table>
<p>A scanned code opens a link, and something has to be listening at the other end of it. An app on an
LG or a Samsung cannot answer a phone's browser. A server of ours in the middle could, and there is
none.</p>`,
    },
    {
      id: 'blocked',
      title: 'The page does not open',
      html: `
<p>The browser only says that it cannot connect, whatever the reason is. In the order worth
trying:</p>
<ol>
  <li><strong>The phone's browser is kept off your own network.</strong> Android 17 and iPhones do that
    until you allow it. On Android the permission is <em>Nearby devices</em>, on an iPhone it is
    <em>Local Network</em>, and it is given to the browser, in the phone's own settings. Another
    browser on the same phone may already have it.</li>
  <li><strong>The phone is on another network</strong>: mobile data, or a guest Wi-Fi. A guest network
    keeps its devices apart on purpose.</li>
  <li><strong>On Windows, the firewall.</strong> Quiblo looks before it shows the code. If it finds the
    way shut, the screen has an <em>Allow</em> button: press it, and then Yes when Windows asks.</li>
  <li><strong>The code is an old one.</strong> Leaving the screen ends it, and coming back makes
    another.</li>
</ol>`,
    },
    {
      id: 'safe',
      title: 'What happens to what you type',
      html: `
<p>It goes from your phone to the screen in front of you, over your own network, and to no other
machine.</p>
<ul>
  <li><strong>The page lives as long as the code is on the screen.</strong> Leaving the screen or
    pressing Save closes it, and nothing is listening after that.</li>
  <li><strong>The form is sealed on the phone</strong> with a key made for that one code. The key is in
    the part of the link a browser never sends, so it passes from the glass to the camera and not over
    the network. A neighbour on the same Wi-Fi can neither read your password nor add a
    playlist.</li>
  <li><strong>The page loads nothing from anywhere else.</strong></li>
</ul>
<p>One thing this does not stop, said here rather than left to be found: the page itself arrives over
plain HTTP, because no browser accepts a certificate for a television's address. Somebody who controls
your router and changes pages as they pass could change this one.</p>`,
    },
  ],
};

export const QUIBLO_REMOTE: WikiPage = {
  slug: 'quiblo-remote',
  title: 'Quiblo Remote',
  summary:
    'A small app that makes your Android phone the remote and the keyboard of Quiblo, in any language.',
  sections: [
    {
      id: 'what',
      title: 'What it is',
      html: `
<p>A separate app, <code>quiblo-remote-&lt;version&gt;.apk</code> on the
<a href="/wiki/downloads#which-apk">releases page</a>, for a phone with Android 12 or later. It plays
nothing. It has the arrows, OK and Back, play and the two skips, volume and mute, channel up and down,
and your phone's own keyboard. Whatever you write there lands in the field on the big screen as you
wrote it, Arabic included.</p>
<table>
  <thead><tr><th>Quiblo on</th><th>It talks over</th><th>You need</th></tr></thead>
  <tbody>
    <tr><td>Android TV and Google TV</td><td>Bluetooth</td><td>Bluetooth on at both ends. No Wi-Fi</td></tr>
    <tr><td>Windows</td><td>Bluetooth</td><td>The same. No firewall is involved</td></tr>
    <tr><td>LG</td><td>Your home Wi-Fi</td><td>The phone on the same Wi-Fi as the television</td></tr>
    <tr><td>macOS and Linux</td><td>—</td><td>Not yet. <a href="/wiki/quiblo-remote#other-ways">The QR code</a> works there</td></tr>
    <tr><td>Samsung</td><td>—</td><td><a href="/wiki/quiblo-remote#keyboard">A Bluetooth keyboard</a>, with English letters</td></tr>
  </tbody>
</table>
<p>LG is the odd one because it lets an app use no Bluetooth before its sets of 2024.</p>`,
    },
    {
      id: 'pair',
      title: 'The first time',
      html: `
<ol>
  <li>On the television or the computer open Quiblo, then <strong>Settings</strong>, then
    <strong>Quiblo Remote</strong>, and leave that page open. Its code opens the page the app is
    on.</li>
  <li>Open Quiblo Remote on the phone and allow <em>nearby devices</em> when Android asks. The Quiblo
    you opened shows up under <strong>Near you</strong>. Tap it.</li>
  <li>The same six digits come up on both screens. If they are the same, say yes on both.</li>
</ol>
<p>That is all, and it is done once. From then on the phone connects by itself whenever Quiblo is open
there, after Bluetooth, the app or the phone was off too. Nothing appears in the system's own Bluetooth
settings, because nothing is paired there.</p>
<p><strong>If the numbers differ, say no.</strong> That is what they are for: something between the two
would have to show you another one.</p>
<p><em>Forget</em>, on either side, ends it. It takes a new number to come back.</p>`,
    },
    {
      id: 'trouble',
      title: 'It does not find my television',
      html: `
<ul>
  <li><strong>Is Quiblo open there, on its own page?</strong> Quiblo listens only while it is the app in
    front, and to a phone it does not know only while <em>Settings, Quiblo Remote</em> is open. If
    another app is in front, nothing answers.</li>
  <li><strong>An LG has to be on the same Wi-Fi as the phone.</strong> A guest network keeps the two
    apart, and so do some routers with a setting called <em>client</em> or <em>AP isolation</em>.</li>
  <li><strong>Android TV and Windows need Bluetooth</strong>, on the set or the computer as well as on
    the phone. A set without it says so on that page.</li>
  <li><strong>Android asks for one permission</strong>, nearby devices. If it was refused and is not
    asked for any more, it is in the phone's settings for Quiblo Remote.</li>
  <li><strong>Bring both up to date.</strong> The remote came with 0.39.0, so Quiblo on the other side
    has to be that or newer.</li>
</ul>`,
    },
    {
      id: 'private',
      title: 'What it can and cannot do',
      html: `
<ul>
  <li><strong>Only Quiblo hears it.</strong> It does not press anything in another app and does not turn
    the television on.</li>
  <li><strong>Every press is sealed</strong> with a key that only your phone and that Quiblo have, made
    when you compared the number. One that somebody recorded and sent again does nothing.</li>
  <li><strong>What you type is kept nowhere</strong>, and the phone's keyboard is asked not to learn from
    it.</li>
  <li><strong>It calls nothing outside your home.</strong> Android has no permission for the home
    network alone, so <code>INTERNET</code> is on the app's list, for LG. What keeps it at home is one
    function in the code that refuses any address a router would carry further, and a test of that
    function. <a href="/wiki/phone-and-screen#at-home">How that is built</a>.</li>
</ul>`,
    },
    {
      id: 'keyboard',
      title: 'As a Bluetooth keyboard',
      html: `
<p>For a Samsung, or a television with no Quiblo on it at all, the phone can say that it is an ordinary
Bluetooth keyboard. It is <strong>Samsung, or no Quiblo at all</strong> in Quiblo Remote, and
<strong>Settings, Phone as a remote</strong> in the phone's Quiblo. Pair it in the television's own
Bluetooth settings, like any keyboard.</p>
<p>It works outside Quiblo too, and it has two limits that come with being a keyboard: it
<strong>types English letters only</strong>, because a keyboard sends keys and not letters, and it types
into whatever is open. Not every LG listens to one, which is why LG has a way of its own above.</p>`,
    },
    {
      id: 'other-ways',
      title: 'A computer and any phone',
      html: `
<p>The desktop program can also show a QR code: <strong>Settings, Use your phone as the remote</strong>.
The phone that scans it gets the arrows, OK, Back, play and a keyboard on a page in its own browser. It is
the way for an iPhone, and for macOS and Linux, and nothing is installed. It needs the phone on the same
network, and lasts until you stop it or close Quiblo.</p>
<p>If the page does not open, <a href="/wiki/set-up-from-your-phone#blocked">the same four things</a>
are worth a look.</p>`,
    },
  ],
};

export const COMPUTERS: WikiPage = {
  slug: 'computers',
  title: 'Quiblo on a computer',
  summary:
    'The television app as a program for Windows, macOS and Linux. A preview: what it does, what it leaves out, and what it was tried on.',
  sections: [
    {
      id: 'install',
      title: 'Installing it',
      html: `
<table>
  <thead><tr><th>System</th><th>File</th></tr></thead>
  <tbody>
    <tr><td>Windows</td><td><code>quiblo-desktop-&lt;version&gt;-windows-setup.exe</code></td></tr>
    <tr><td>macOS 12 and later</td><td><code>quiblo-desktop-&lt;version&gt;-macos.dmg</code>, one file for both kinds of Mac</td></tr>
    <tr><td>Linux</td><td><code>quiblo-desktop-&lt;version&gt;-linux.deb</code>, <code>.rpm</code> or <code>.AppImage</code></td></tr>
  </tbody>
</table>
<p><strong>Not every release has them.</strong> Each system has to build its own, and that is started by
hand, so a release may carry the files for some of them or for none. The newest one that does is on the
<a href="https://github.com/quiblo-iptv/quiblo-app/releases">releases page</a>.</p>
<p><strong>Windows and macOS warn before they open it the first time</strong>, because it is not signed
with a certificate anybody pays for. <a href="/wiki/downloads#verify">Check the file</a> against the
<code>.sha256</code> beside it, and then decide.</p>
<p><strong>This is a preview.</strong> It has been used on one Windows 11 computer. The macOS and Linux
programs are built by the same recipe and nobody on this project has opened them yet. If you do, we
would like to hear.</p>`,
    },
    {
      id: 'use',
      title: 'Using it',
      html: `
<p>It is the <a href="/wiki/television">television app</a>, with the same screens and the same words, so
everything on that page holds here. It is driven the same way:</p>
<table>
  <thead><tr><th>Key</th><th>Does</th></tr></thead>
  <tbody>
    <tr><td>Arrows</td><td>Move</td></tr>
    <tr><td>Enter</td><td>OK. Held, it is a long press: a channel's listing, or a profile's menu</td></tr>
    <tr><td>Escape</td><td>Back</td></tr>
  </tbody>
</table>
<p>The mouse works too. On Windows and Linux there is no bar of the system above the picture: three
buttons float in the corner, and leave with the controls while something plays.</p>
<p>A phone can <a href="/wiki/set-up-from-your-phone">fill in your account</a> and
<a href="/wiki/quiblo-remote">be the remote</a>.</p>`,
    },
    {
      id: 'missing',
      title: 'What it leaves out',
      html: `
<ul>
  <li><strong>Playlists from a file.</strong> An address or an Xtream account, for now.</li>
  <li><strong>Backup and restore.</strong></li>
  <li><strong>Dolby sound.</strong> The web view it plays through has none. It says that the format is not
    supported, rather than playing silently.</li>
  <li><strong>Updating itself.</strong> When a release has a newer file for computers it tells you, and you
    fetch it from the releases page.</li>
</ul>`,
    },
    {
      id: 'network',
      title: 'What it does on your network',
      html: `
<p>Your computer talks to your provider directly, as the Android apps do.</p>
<ul>
  <li><strong>For playing</strong>, the program fetches the stream and hands it to its own window through
    a port on this computer's loopback address, behind a key made at each start. No other machine can
    reach it. It is there because a web view may not read a stream from another host.</li>
  <li><strong>For a phone</strong>, it listens on the home network only while a code is on the screen, or
    while a phone is the remote.</li>
  <li><strong>On Windows</strong> <em>Allow</em> adds one rule to the firewall: for Quiblo alone, and for
    devices on your own network. To take it away again, as an administrator:
    <code>netsh advfirewall firewall delete rule name=Quiblo</code>.</li>
</ul>
<p><strong>Your password is encrypted, and a little less well than on Android.</strong> There is no
Keystore here, so it is sealed with a key that the web view keeps and will not hand out, even to the
app. A program that can run its own code inside Quiblo could still use that key.</p>`,
    },
    {
      id: 'no-window',
      title: 'No window opens',
      html: `
<p>The window is drawn by a part of the system. When that part is missing or damaged, Quiblo opens a page
in your browser that says what to do:</p>
<ul>
  <li><strong>Windows</strong>: Settings, Apps, Installed apps, <em>Microsoft Edge WebView2 Runtime</em>,
    the three dots, Modify, then Repair. If it is not in the list, it is on
    <a href="https://developer.microsoft.com/microsoft-edge/webview2/">Microsoft's page</a>. It is not
    the Edge browser, and Edge is not needed.</li>
  <li><strong>Linux</strong>: install WebKitGTK 4.1, which is <code>libwebkit2gtk-4.1-0</code> on Debian
    and Ubuntu.</li>
</ul>`,
    },
  ],
};

export const LG_AND_SAMSUNG: WikiPage = {
  slug: 'lg-and-samsung',
  title: 'LG and Samsung televisions',
  summary:
    'Packages for sets from 2020 on, as previews. Neither store has Quiblo, so both go in through developer mode.',
  sections: [
    {
      id: 'state',
      title: 'Before you start',
      html: `
<table>
  <thead><tr><th></th><th>LG</th><th>Samsung</th></tr></thead>
  <tbody>
    <tr><td>File</td><td><code>quiblo-webos-&lt;version&gt;.ipk</code></td><td><code>quiblo-tizen-&lt;version&gt;-unsigned.wgt</code></td></tr>
    <tr><td>Sets</td><td>webOS TV 5 and later (2020)</td><td>Tizen 5.5 and later (2020)</td></tr>
    <tr><td>Tried on</td><td><strong>One set</strong>, from 2021</td><td><strong>None yet</strong></td></tr>
    <tr><td>To install it</td><td>A free LG developer account of your own, and a computer</td><td>A Samsung account of your own, a certificate made with it, and a computer</td></tr>
    <tr><td>The phone as a remote</td><td><a href="/wiki/quiblo-remote">Quiblo Remote</a>, any language</td><td><a href="/wiki/quiblo-remote#keyboard">Bluetooth keyboard</a>, English letters</td></tr>
  </tbody>
</table>
<p>It is the <a href="/wiki/television">television app</a> with the same screens, driven with the set's
own remote. Playlists from a file, backup and restore, and the check for a newer version are not in it:
a television has no file picker, and neither maker lets an app install another version of itself.</p>`,
    },
    {
      id: 'lg',
      title: 'Installing on an LG',
      html: `
<ol>
  <li>On the set, install <strong>Developer Mode</strong> from LG's store, sign in with your developer
    account, and turn <strong>Dev Mode Status</strong> on. The set restarts.</li>
  <li>On a computer with <a href="https://nodejs.org">Node</a>, install LG's command line tools:
    <code>npm install -g @webos-tools/cli</code>.</li>
  <li>Run <code>ares-setup-device</code> and add the set: its address, port <code>9922</code>, user
    <code>prisoner</code>, no password.</li>
  <li>In the Developer Mode app turn <strong>Key Server</strong> on. Then run
    <code>ares-novacom --device &lt;name&gt; --getkey</code> and type the passphrase the set shows.</li>
  <li><code>ares-install --device &lt;name&gt; quiblo-webos-&lt;version&gt;.ipk</code></li>
</ol>
<p>Quiblo is then among the set's apps like any other.</p>
<p><strong>Developer mode runs out.</strong> The set then removes everything that was installed with it,
unless you press <strong>EXTEND</strong> in that app in time. The time that is left is on its first
screen.</p>
<p>These steps are
<a href="https://webostv.developer.lge.com/develop/getting-started/developer-mode-app">LG's own</a>.</p>`,
    },
    {
      id: 'samsung',
      title: 'Installing on a Samsung',
      html: `
<p>A Samsung takes only what was signed for that very set, with a certificate you make yourself. Nobody
can do that part for you, which is why the file says <em>unsigned</em>.</p>
<ol>
  <li>Install Tizen Studio, with the TV extension and the Samsung Certificate Extension.</li>
  <li>On the set open <strong>Apps</strong>, type <code>12345</code>, turn developer mode on, give it
    your computer's address, and restart the set.</li>
  <li><code>sdb connect &lt;address of the set&gt;</code></li>
  <li>In Tizen Studio's <strong>Certificate Manager</strong> make a profile for Samsung and TV, with the
    set's DUID in it. Keep the author certificate: an update has to be signed with the same one.</li>
  <li>The <code>.wgt</code> is a zip. Unpack it into an empty folder, and have it signed and packed:
    <code>tizen package -t wgt -s &lt;profile&gt; -- &lt;folder&gt;</code></li>
  <li><code>tizen install -n &lt;the new .wgt&gt; -- &lt;folder&gt;</code></li>
</ol>
<p>The steps are Samsung's, for
<a href="https://developer.samsung.com/smarttv/develop/getting-started/setting-up-sdk/creating-certificates.html">the
certificate</a> and
<a href="https://developer.samsung.com/smarttv/develop/getting-started/using-sdk/tv-device.html">the
set</a>. <strong>Nobody has reached the last one with Quiblo yet.</strong> If you do, or if you get stuck,
<a href="https://github.com/quiblo-iptv/quiblo-app/issues">tell us</a>.</p>`,
    },
  ],
};
