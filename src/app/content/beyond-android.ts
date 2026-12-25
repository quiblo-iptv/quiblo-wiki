import type { WikiPage } from '../core/wiki.model';

/**
 * The half of the repository that is not an Android player: the web app, and the two ways a
 * phone talks to a screen.
 *
 * In a file of its own beside `architecture.ts`, for the reason `other-screens.ts` is beside
 * `using.ts`.
 */

export const WEB_APP: WikiPage = {
  slug: 'web-app',
  title: 'Beyond Android',
  summary:
    'One web app for computers, LG and Samsung: why it is a second codebase, how it is layered, and what keeps the two saying the same thing.',
  sections: [
    {
      id: 'why',
      title: 'Why it was written twice',
      html: `
<p>Neither LG nor Samsung runs Kotlin for Android. Both run web apps, and a computer runs one well
enough with a small program round it. The ways to avoid a second codebase were looked at first:</p>
<table>
  <thead><tr><th>Way</th><th>Why not</th></tr></thead>
  <tbody>
    <tr><td>Compose for the web</td><td>It needs Chromium 119, which LG and Samsung both reached with their sets of 2025. LG's of 2020 has 68</td></tr>
    <tr><td>Kotlin/JS for the core</td><td>The core is JVM Kotlin: Room, OkHttp, <code>java.text</code>. Making it multiplatform would rewrite, for new platforms, the half of the app that already works</td></tr>
    <tr><td>A web page around the Android app</td><td>There is no such thing</td></tr>
  </tbody>
</table>
<p>So <code>web/</code> is TypeScript and Preact, packaged three times: a program made with
<a href="https://tauri.app">Tauri</a> for Windows, macOS and Linux, an <code>.ipk</code> for LG and a
<code>.wgt</code> for Samsung. It is not a website, and nobody has to host it.</p>`,
    },
    {
      id: 'layers',
      title: 'Four layers, and a test between them',
      html: `
<table>
  <thead><tr><th>Folder</th><th>Holds</th></tr></thead>
  <tbody>
    <tr><td><code>src/core</code></td><td>Parsers, Xtream, titles, the catalogue, the guide, history, suggestions, the remote's conversation. It never touches the page</td></tr>
    <tr><td><code>src/platform</code></td><td>The machine, behind one interface: browser, desktop, webOS, Tizen</td></tr>
    <tr><td><code>src/player</code></td><td>Two engines: a <code>&lt;video&gt;</code> with hls.js and mpegts.js, and Samsung's AVPlay</td></tr>
    <tr><td><code>src/ui</code></td><td>The screens, the remote's focus, one stylesheet. It reaches the rest through two files</td></tr>
    <tr><td><code>desktop</code></td><td>The Rust half: requests, the stream relay, the phone's page, Bluetooth, the firewall, the window</td></tr>
    <tr><td><code>webos</code>, <code>tizen</code></td><td>The manifest and icons of each, and LG's service for Quiblo Remote</td></tr>
  </tbody>
</table>
<p>A test reads every import and fails when one crosses. It is
<a href="/wiki/architecture-overview#no-compose">the rule that pays for itself</a>, said again in another
language.</p>`,
    },
    {
      id: 'same',
      title: 'What stops the two from drifting',
      html: `
<ul>
  <li><strong>The Kotlin app is the reference.</strong> A rule that exists there is ported with a comment
    that names the file it came from, and with its tests. Nobody invents a second answer to a question
    the project has already answered.</li>
  <li><strong>A bug found in one is a bug in both</strong> until somebody has looked.</li>
  <li><strong>The words are the television's.</strong> They are copied out of the Android app's string
    files by a script, and a test fails when somebody has forgotten to run it.</li>
</ul>`,
    },
    {
      id: 'old-sets',
      title: 'Written for a television from 2020',
      html: `
<ul>
  <li><strong>The oldest engine is Chromium 68.</strong> The build rewrites syntax and not the library, so
    anything newer has to be brought along or not used. A flex box has no <code>gap</code> there, and
    there is no <code>inset</code>, no <code>aspect-ratio</code> and no <code>clamp()</code>. That is a
    written rule and no test reads the styles for it, so a review has to.</li>
  <li><strong>A slow processor and little memory.</strong> A catalogue can hold a hundred thousand titles.
    No list is drawn whole, and nothing walks the catalogue for a key press.</li>
  <li><strong>The catalogue is saved whole</strong>, one record for each source and kind, in IndexedDB. A
    row for each title takes a television minutes to write.</li>
  <li><strong>The focus is ours.</strong> Every engine has its own idea of where <em>right</em> goes, and
    the oldest has none.</li>
  <li><strong>A dp is <code>100vw / 960</code></strong>, so the television app's numbers serve every size of
    screen.</li>
</ul>`,
    },
    {
      id: 'relay',
      title: 'Streams on a computer',
      html: `
<p>A web view will not let a page read a stream from another host. So the Rust half fetches it and hands it
to the window through a port on the computer's own loopback address, behind a key made at each start. It is
the same program on both ends of that port, and no other machine can reach it. The connection to the
provider is still direct, from the viewer's computer.</p>
<p>LG plays through the set's own player and Samsung through AVPlay, so neither needs a relay.</p>`,
    },
    {
      id: 'secrets',
      title: 'The password, without a Keystore',
      html: `
<p>It is encrypted with a key that the engine keeps and will not hand out, even to the app. Somebody who
can run code inside the app can still <em>use</em> that key, which is weaker than Android. It is written in
the scope document so that nobody finds it out.</p>`,
    },
    {
      id: 'preview',
      title: 'What "preview" promises',
      html: `
<p>The packages are checked by LG's own tool and against Samsung's schema, and the engines against fakes of
the documented interfaces. That is not the same as a television. The first LG this ran on showed two things
in one evening that no document had: a phone paired as a keyboard connects and its keys go nowhere, and a
service packed with an app may listen on the network after all.</p>
<p>So each platform stays a preview until it has been driven on a real set, and
<a href="/wiki/computers">its page</a> <a href="/wiki/lg-and-samsung#state">says what it was tried
on</a>.</p>`,
    },
  ],
};

export const PHONE_AND_SCREEN: WikiPage = {
  slug: 'phone-and-screen',
  title: 'How a phone talks to a screen',
  summary:
    'The page behind the QR code, and the conversation of Quiblo Remote: six digits, one key, and two ways to carry it.',
  sections: [
    {
      id: 'rule',
      title: 'The constraint everything follows from',
      html: `
<p>Every other player solves this with a website: the television shows a number, and you type your password
into somebody's server. Quiblo has no server and never will, so the only machine left to ask is the one in
the room.</p>
<p>That gives three rules for anything here. It <strong>listens only while somebody asked for it</strong>,
<strong>what passes is sealed</strong> because a home network has other people on it, and <strong>a stranger
in the middle has to be seen</strong> rather than assumed away.</p>`,
    },
    {
      id: 'form',
      title: 'One page and one form',
      html: `
<p>The set-up page is served by the television itself. <code>SetupServer</code> knows two requests, and it
was written here rather than taken from a library: every line of a general server that this app would never
use is a line somebody on the network could.</p>
<ul>
  <li>It binds to the home network's own address, on a port the system chooses, and never to every address
    the device has.</li>
  <li>The link in the code ends in <code>#</code> and a key made for that code. A browser never sends what is
    after the <code>#</code>, so the key goes from glass to camera.</li>
  <li>The form is sealed on the phone with ChaCha20-Poly1305 before it is sent. One that was not sealed with
    this key is refused.</li>
  <li>The first complete form closes the server. So does leaving the screen.</li>
</ul>
<p>On a computer the same page is served by the Rust half, which also uses it for the browser remote. There
it goes on until the viewer stops it, and every press carries a count, so one that was heard and sent again
does nothing.</p>`,
    },
    {
      id: 'conversation',
      title: 'The conversation of Quiblo Remote',
      html: `
<p>Quiblo is the one that is found, and the phone is the one that calls. The first time:</p>
<ol>
  <li>The phone makes a key pair and sends a <strong>hash</strong> of its public key and a random number. That
    is a promise: it cannot change its mind afterwards.</li>
  <li>Quiblo answers with its own public key and random number.</li>
  <li>The phone reveals what it promised. Both sides work out the same six digits from everything that was
    said, and somebody says yes to them on both screens.</li>
</ol>
<p><strong>The promise is what makes six digits enough.</strong> Somebody in the middle has to choose a key
before hearing the other one, and so has one guess in a million rather than as many as a computer can
make.</p>
<p>Both keep one shared key from then on. Each later connection makes new seals from that key and two fresh
random numbers, one for each direction, so what was recorded from yesterday opens nothing today. Buttons go
as <em>down</em>, <em>still down</em> and <em>up</em>, which is why a held arrow runs along a row. Text goes
as text, not as keys, which is why any language works.</p>
<p>The language is written three times: in Kotlin in <code>:core:remote</code>, in Rust for Windows and in
TypeScript for LG. <strong>All three are tested against one recorded conversation</strong>, so a change that
only one of them understands fails in the other two.</p>`,
    },
    {
      id: 'carriers',
      title: 'Two ways to carry it',
      html: `
<table>
  <thead><tr><th></th><th>Bluetooth Low Energy</th><th>The network at home</th></tr></thead>
  <tbody>
    <tr><td>Where</td><td>Android TV, Windows</td><td>LG</td></tr>
    <tr><td>Finding</td><td>Quiblo offers a service with an id of its own, and the phone looks for that id alone</td><td>The phone asks everybody on the Wi-Fi, and a Quiblo answers with a port to call</td></tr>
    <tr><td>One message</td><td>One write, never longer than 157 bytes</td><td>The same bytes, with their length in front</td></tr>
    <tr><td>Still there?</td><td>The radio knows</td><td>An empty message every three seconds</td></tr>
  </tbody>
</table>
<p>The conversation does not know which one it is on. LG has the second because it lets an app use no Bluetooth
before its sets of 2024. There a small service packed with the app does the listening, holds no key, and
passes sealed bytes to the page and back.</p>
<p>It is not the system's own Bluetooth pairing, and it is not a Bluetooth keyboard. A keyboard sends keys and
not letters, and it types into whatever is open.</p>`,
    },
    {
      id: 'at-home',
      title: 'An app with INTERNET that never leaves the house',
      html: `
<p>As first written, Quiblo Remote had no <code>INTERNET</code> permission at all, and Android itself guaranteed
that what you type could not be sent anywhere. LG took that away: Android has no permission for the home network
alone.</p>
<p><strong>That is a real loss, and the scope document calls it one.</strong> What stands in its place is
<code>HomeProtocol.isAtHome</code>, one function that says whether an address is one no router carries any
further. The phone calls no other, and only one that answered as a Quiblo. The television answers no other
either. It has a test of its own.</p>`,
    },
    {
      id: 'when',
      title: 'When it listens',
      html: `
<ul>
  <li>Only while Quiblo is the app in front. Behind another app, or closed, the radio is off and the ports are
    shut.</li>
  <li>Then only once a phone is known, or while the page that asks for a new one is open. Somebody who has no
    such phone never has a radio turned on for it.</li>
  <li>A phone that is not known, while nobody is waiting for one, is told so and hung up on.</li>
</ul>`,
    },
  ],
};
