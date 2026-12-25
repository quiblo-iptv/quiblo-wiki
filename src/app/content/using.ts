import type { WikiPart } from '../core/wiki.model';
import { COMPUTERS, LG_AND_SAMSUNG, QUIBLO_REMOTE, SET_UP_FROM_PHONE } from './other-screens';
import { RELEASE_NOTES } from './release-notes';

export const USING: WikiPart = {
  id: 'using',
  title: 'Using Quiblo',
  blurb:
    'Installing it, pointing it at a source, and what every screen and setting actually does. Written for someone holding the app, not reading the code.',
  pages: [
    {
      slug: 'downloads',
      title: 'Downloads',
      summary:
        'Which file to take, how to check it is the one we published, and what a preview is.',
      sections: [
        {
          id: 'where',
          title: 'Where releases live',
          html: `
<p>Every release is published on
<a href="https://github.com/quiblo-iptv/quiblo-app/releases">GitHub Releases</a>. There is no
store listing. The apps look at that page once each time they open and say so when there is
something newer. The television fetches and installs it for you; the phone and the computer open
the page. See <a href="/wiki/settings-reference#updates">Checking for updates</a>.</p>
<p>Each release carries a file for every kind of screen, and a <code>.sha256</code> beside
each.</p>`,
        },
        {
          id: 'which-apk',
          title: 'Which file is yours',
          html: `
<table>
  <thead><tr><th>File</th><th>Install it on</th></tr></thead>
  <tbody>
    <tr><td><code>quiblo-&lt;version&gt;.apk</code></td><td>A phone or a tablet</td></tr>
    <tr><td><code>quiblo-tv-&lt;version&gt;.apk</code></td><td>Android TV or Google TV</td></tr>
    <tr><td><code>quiblo-remote-&lt;version&gt;.apk</code></td><td>Your phone, as <a href="/wiki/quiblo-remote">the remote</a> of Quiblo on a bigger screen. Android 12 and later</td></tr>
    <tr><td><code>quiblo-desktop-&lt;version&gt;-…</code></td><td><a href="/wiki/computers">Windows, macOS and Linux</a>. Preview, and not in every release</td></tr>
    <tr><td><code>quiblo-webos-&lt;version&gt;.ipk</code></td><td><a href="/wiki/lg-and-samsung#lg">LG televisions</a> from 2020 on. Preview</td></tr>
    <tr><td><code>quiblo-tizen-&lt;version&gt;-unsigned.wgt</code></td><td><a href="/wiki/lg-and-samsung#samsung">Samsung televisions</a> from 2020 on. Preview</td></tr>
  </tbody>
</table>
<p>They are separate applications with different ids, so they can sit beside each other on one
device without interfering. The first two share every layer beneath the screens; what differs is the
interface, and a television interface driven by a remote is a different piece of work rather than
the same one stretched.</p>
<p><strong>The phone APK will install on a television and then never appear in its
launcher.</strong> That is the most common confusion we hear about, and it is by design rather
than a packaging fault: the phone build declares no leanback launcher entry, because a
touch-first interface reached with a D-pad is worse than no entry at all. Install the
<code>-tv</code> one there.</p>
<p>The minimum Android version is <strong>11 (API 30)</strong> for the phone and the television, and
12 for the remote.</p>`,
        },
        {
          id: 'verify',
          title: 'Checking what you downloaded',
          html: `
<p>Every file is published with its SHA-256 checksum beside it, so you can confirm the one you
have is the one we built. Download both, put them in the same directory, and run:</p>
<pre><code>sha256sum -c quiblo-&lt;version&gt;.apk.sha256</code></pre>
<p>On Windows, <code>certutil -hashfile quiblo-&lt;version&gt;.apk SHA256</code> prints the
hash to compare by eye.</p>
<p>This is worth doing because an IPTV player is exactly the kind of app that gets
repackaged with something added. A checksum that matches means the file came from our build,
whatever site you found it on — and a checksum that does not match means throw it away, no
matter how plausible the source looks.</p>
<p>Every published APK is signed with the project's release key. Android will refuse to
install a build signed with a different key over one of ours, which is a second, automatic
version of the same check. The files for computers, LG and Samsung carry no such signature, so for
those the checksum is the only check there is.</p>`,
        },
        {
          id: 'stable-and-pre',
          title: 'Stable releases, pre-releases and previews',
          html: `
<p><strong>A preview is about the platform.</strong> The files for computers, LG and Samsung are in the
same release as the APKs, made from the same version, and they have been on one real thing at most.
<a href="/wiki/computers#install">Computers</a> and <a href="/wiki/lg-and-samsung#state">LG and
Samsung</a> say what each was tried on.</p>
<p>Some releases are marked <strong>Pre-release</strong> on that page. The difference is a
claim about testing, not about the build process — both are built and signed identically by
the same automation.</p>
<ul>
  <li><strong>A beta</strong> is feature-complete for its version and has been swept on real
    devices. It is the one to take if you want to help us find things.</li>
  <li><strong>An alpha</strong> exists to prove the release machinery works. It is not for
    watching television with.</li>
  <li><strong>A stable release</strong> is one with no pre-release marker, and it is what
    GitHub offers as "Latest".</li>
</ul>
<p>Version numbers follow semantic versioning: the middle number moves when something is
added, the last when something is fixed.</p>`,
        },
        {
          id: 'upgrading',
          title: 'Upgrading, and the one case that needs an uninstall',
          html: `
<p>Installing a newer APK over an older one keeps everything — sources, favourites, history
and profiles all survive, and the database migrates itself.</p>
<p><strong>The exception is a build somebody handed you before the project published signed
releases.</strong> Those were signed with the Android debug key, and Android will not upgrade
over one with a properly-signed build: the install simply fails, usually with a message about
conflicting signatures that does not explain itself. Uninstall the old build first.</p>
<p>On a television, "uninstall" can also mean uninstalling for <em>another user account on the
device</em> — a build installed under a second profile blocks the install without appearing in
the launcher you are looking at. If a television refuses a release for no visible reason,
that is the first thing to check.</p>`,
        },
      ],
    },
    // Straight after Downloads: somebody who has just fetched an APK wants to know what is in
    // it. Its own file, because this page gains a section on every release.
    RELEASE_NOTES,
    {
      slug: 'getting-started',
      title: 'Getting started',
      summary: 'Install it, add a playlist or an account, and start watching.',
      sections: [
        {
          id: 'install',
          title: 'Installing',
          html: `
<p>Quiblo comes from GitHub Releases, as a file for each kind of screen. There is no store
listing. <a href="/wiki/downloads#which-apk">Downloads</a> says which file is yours.</p>
<ul>
  <li><strong>A phone or a tablet</strong>: open the APK on it and allow the install.</li>
  <li><strong>Android TV or Google TV</strong>: the <code>-tv</code> APK, usually sideloaded with
    <code>adb install</code> or a file manager. The phone's APK installs there too and then never
    appears in the launcher, by design.</li>
  <li><strong>A computer</strong>: <a href="/wiki/computers">an installer</a>.</li>
  <li><strong>An LG or a Samsung</strong>: <a href="/wiki/lg-and-samsung">developer mode</a>, and a
    computer to do it from.</li>
</ul>
<p>What follows is the same everywhere.</p>`,
        },
        {
          id: 'first-source',
          title: 'Adding your first source',
          html: `
<p>A fresh install opens on two short screens: what Quiblo is, and what you are agreeing to.
They are the <a href="/wiki/terms">terms</a> in brief, with the full version a link away — the
text is on the screen itself because a television cannot usefully follow a link. There is no
decline button. Somebody who does not accept can read and leave; an app that force-quits on
decline is theatre, and it teaches people to press the button without reading. You will not see
these screens again unless the terms materially change.</p>
<p>Then Quiblo asks who is watching — see <a href="/wiki/profiles">Who is watching</a>, and
answer it with a name, or with Guest. After that it has no content, so the next step is to add
a source.</p>
<p>On the phone that is the <strong>Sources</strong> destination. On the television it is offered on
the first launch, and afterwards it is in <strong>Settings</strong>, then
<strong>Playlists</strong>: adding one is something a viewer does once, and a remote should not
spend a top-level position on it.</p>
<p><strong>On a television or a computer, let your phone do the typing.</strong> Press <em>Use your
phone</em>, scan the code, and fill the form in there. See
<a href="/wiki/set-up-from-your-phone">Setting up from your phone</a>.</p>
<p>One form covers both kinds, and which one you mean is inferred from what you leave
empty:</p>
<table>
  <thead><tr><th>Fill in</th><th>You get</th></tr></thead>
  <tbody>
    <tr><td>URL only</td><td>An <strong>M3U playlist</strong></td></tr>
    <tr><td>URL + username + password</td><td>An <strong>Xtream account</strong></td></tr>
  </tbody>
</table>
<p>That removes a mode toggle from a screen where every control costs a press — which matters
much more on a remote than on a phone.</p>
<h4>M3U</h4>
<p>Either a remote URL or a local file. An M3U carries a display name, optional attributes
(<code>tvg-id</code>, <code>tvg-logo</code>, <code>group-title</code>) and a stream URL per
entry. It carries <em>no</em> programme schedule, so there is no guide for an M3U source, and
that is a property of the format rather than a missing feature.</p>
<p>One consequence worth knowing: the M3U parser assigns every entry the <em>Live</em> kind,
because an M3U has no way to say otherwise. <strong>The Movies and Series tabs cannot be
populated from an M3U at all</strong> — they need Xtream.</p>
<h4>Xtream</h4>
<p>The server address (for example <code>http://example.invalid:8080</code>), a username and a
password. Adding the account costs one authentication call and up to six catalogue calls,
stopping at the first refusal.</p>
<p>Your password goes into encrypted storage and never into the database, the backup file, or
any log.</p>
<h4>Changing one later</h4>
<p>Providers change their addresses and passwords. <strong>Edit</strong> on a source changes its
name, address, username or password, and keeps every favourite and every place in a film. Leaving the
password empty keeps the one you have. If the provider does not accept the change, nothing is
changed.</p>
<h4>A playlist in your own home</h4>
<p>Android 17 keeps an app off the home network until you allow it, so Quiblo asks before it loads a
playlist from your computer or NAS. If yours is on the internet you will not see the question.</p>`,
        },
        {
          id: 'what-costs',
          title: 'What costs a request to your provider',
          html: `
<p>Worth understanding, because getting an account throttled is the failure mode this project
has met most often. See <a href="/wiki/what-we-learned#blocks">the provider blocks</a>.</p>
<table>
  <thead><tr><th>Action</th><th>Requests</th></tr></thead>
  <tbody>
    <tr><td>Adding a source, or pressing Refresh</td><td>auth + up to 6 catalogue calls</td></tr>
    <tr><td>Opening the app</td><td>the same, once for each source</td></tr>
    <tr><td>Coming back to an app left open</td><td>the same, if the last answer is more than fifteen minutes old. Otherwise none</td></tr>
    <tr><td>A stream that fails</td><td>one question about the account, at most once a minute, to say <a href="/wiki/troubleshooting#verdict">whose side it is on</a></td></tr>
    <tr><td>Anything else on a browse screen</td><td><strong>none</strong> — favouriting, scrolling and filtering are local</td></tr>
    <tr><td>A live row the list <em>settles</em> on</td><td>one guide call, once ever per channel, skipped when cached</td></tr>
    <tr><td>A live row merely scrolled past</td><td><strong>none</strong></td></tr>
    <tr><td>Asking a channel for its <a href="/wiki/phone-app#guide">full listing</a></td><td>one call, once per channel per session — and only when you ask</td></tr>
    <tr><td>Opening a series</td><td>one call, cached for the session</td></tr>
    <tr><td>Opening a film</td><td>one call, cached for the session</td></tr>
  </tbody>
</table>
<p><strong>The catalogue is asked for when the app opens, and by nothing you do inside it.</strong>
Not on a tab switch, not on scroll. Until 0.36.2 it was read again every four days unless you pressed
Refresh, so an episode published today could be four days away. Opening the app never waits longer
than five seconds for the answer, and when there is nothing new nothing is written. An account that
has expired, or that its provider is refusing, is not asked again and again in the background.</p>
<p>Every one of the above also passes a token bucket: a burst of eight is allowed
through untouched, so a refresh you asked for is never slowed down, and after that requests
are spaced one every 400&nbsp;ms — two and a half a second — however many rows go by.</p>
<p>One thing on this page costs nothing to your provider at all: <strong>describing the
catalogue</strong> talks to The Movie Database with your own key, and never to the panel.
It has <a href="/wiki/settings-reference#scan">its own budget</a>.</p>`,
        },
      ],
    },

    {
      slug: 'profiles',
      title: 'Who is watching',
      summary:
        'Local profiles: separate favourites and resume points, a guest that leaves nothing behind, and no PIN.',
      sections: [
        {
          id: 'what-they-are',
          title: 'What a profile owns',
          html: `
<p>A household shares a television, and almost nothing about how you watch is shared with it.
A profile carries <strong>everything you choose</strong>; what is left over belongs to the
device.</p>
<table>
  <thead><tr><th>Yours</th><th>The device's</th></tr></thead>
  <tbody>
    <tr><td>Favourites</td><td>Sources and passwords</td></tr>
    <tr><td>Resume points, including per episode</td><td>The Movie Database key, and what it has cached</td></tr>
    <tr><td>Continue watching</td><td>Backup and restore</td></tr>
    <tr><td>Theme and colour</td><td>Whether the app checks for updates when it opens</td></tr>
    <tr><td>Playback tuning — skip, buffering, quality, auto-next</td><td></td></tr>
    <tr><td>Subtitle style</td><td></td></tr>
    <tr><td>Hidden, renamed and reordered categories</td><td></td></tr>
    <tr><td>Hidden writing systems</td><td></td></tr>
    <tr><td>Which tabs the bar shows</td><td></td></tr>
    <tr><td>Merging duplicate titles, and collapsing shelves</td><td></td></tr>
    <tr><td>Channel logo lookup, and the player's ambient light</td><td></td></tr>
  </tbody>
</table>
<p>The dividing line is whether a setting describes the person on the sofa or the television
and the account behind it. A theme is a taste; a playlist is the household's, and a home that
had to type its Xtream credentials in once per person would rightly call that a bug. The
update check sits on the right for the same reason — it decides whether <em>the device</em>
makes a request, and a home where that depended on who pressed a profile first could not
answer "does this app phone out?" at all.</p>
<p><strong>The settings screen says which is which.</strong> It opens on two tabs,
<strong>Profile</strong> and <strong>App</strong>, and every control sits under the one that
owns it. Switching profile redraws the app immediately — the theme, the shelves and the tab
bar change with the favourites.</p>
<p><strong>It was not always this way.</strong> Until 2026-08-24 a profile carried favourites
and resume points and nothing else, and everything in the table's left column was shared. Two
people on one television had their own lists and one shared idea of what the app looked like,
with nothing on screen saying where the line was. If you are upgrading, see
<a href="/wiki/profiles#upgrading">Upgrading</a> — nothing changes until somebody changes
it.</p>`,
        },
        {
          id: 'choosing',
          title: 'Choosing, and switching',
          html: `
<p>The chooser stands in front of the app on both the phone and the television: until somebody
has said who they are, nothing is drawn that would have to read a favourite or a resume point
to draw itself. It offers the profiles that exist, a field to add another, and Guest.</p>
<p>Your choice is remembered between launches, so the chooser is not a screen you meet every
day — only on a first launch, after switching, and after a guest session ends.
<strong>Switch profile</strong> lives under Settings on both apps and brings the chooser
back.</p>
<p>A new profile is a name and one of twelve faces made from it, the same twelve on every device for
the same name.</p>
<p><strong>Renaming, changing a face, deleting</strong>: <em>Manage profiles</em> under Settings, or a
long press on the profile in the chooser — on a television, hold OK. Renaming keeps everything.
Deleting asks first, says what goes with it, and takes all of it: favourites, places in films, what
it was suggested, and every setting it had chosen. A guest is not in the list; it ends by
leaving.</p>`,
        },
        {
          id: 'guest',
          title: 'Guest',
          html: `
<p><strong>Guest is the profile that leaves nothing behind.</strong> It favourites and resumes
like any other while it is running, and when the guest leaves, all of it is deleted.</p>
<p>It is also deleted at every startup, which is not belt and braces — it is the only version
that works. A television is switched off at the wall, and a process the system kills never
gets to tidy up after itself. Clearing at startup is a promise the app can keep whatever
happened to the last session.</p>
<p>There is at most one guest at a time, because a second would be a second set of throwaway
favourites that nobody could tell apart in the chooser.</p>`,
        },
        {
          id: 'no-pin',
          title: 'No PIN, and what that means',
          html: `
<p>There is no password and no PIN on a profile. This answers <em>whose favourites are
these</em>, not <em>who is allowed to watch what</em> — anybody holding the remote can switch
to any profile.</p>
<p>Parental control is a different feature with different requirements, and offering a
chooser that looks like a lock without being one would be worse than offering neither. If you
need to restrict what a child can reach, Quiblo does not do that today.</p>`,
        },
        {
          id: 'upgrading',
          title: 'Upgrading from a version without profiles',
          html: `
<p>Nothing is lost. Everything already on the device — every favourite, every resume point — is
moved onto a single profile named <strong>Default</strong>, and the first launch after
upgrading shows the chooser with that profile in it. Pick it and everything is where you left
it.</p>
<p>A household of one can pick Default every few weeks and otherwise forget the feature
exists.</p>
<p><strong>The same is true of the settings that moved on 2026-08-24.</strong> Every profile
starts out seeing the settings the device already had — your theme, your skip interval, your
hidden writing systems — rather than starting from defaults. They only go their own way when
somebody changes one, and then only for that person. Nobody is asked to set the app up
again.</p>`,
        },
      ],
    },

    {
      slug: 'phone-app',
      title: 'The phone app',
      summary: 'Browsing, searching, favourites, the player and its gestures.',
      sections: [
        {
          id: 'browsing',
          title: 'Browsing',
          html: `
<p>Six destinations along the bottom: <strong>Home</strong>, <strong>Live</strong>,
<strong>Movies</strong>, <strong>Series</strong>, <strong>Favourites</strong> and
<strong>Sources</strong>. Settings and your own face are at the top: tap the face to switch who is
watching. The middle four can each be switched off per profile — see
<a href="/wiki/settings-reference#tabs">Tabs</a>. Home stays because the app opens there, and Sources
because it is the only way to the screen that adds a playlist.</p>
<h4>Home</h4>
<p>Featured titles from your own catalogue across the top, then what you were halfway through, then
<em>Popular Movies</em> and <em>Popular Series</em> — what the world is watching, of what your provider
carries — <em>Recently Added</em>, and <em>You May Like</em>, which says under each title what you
watched that put it there. The popular and suggested shelves need
<a href="/wiki/settings-reference#metadata">a Movie Database key</a>, suggestions are worked out on the
device and sent nowhere, and a shelf with nothing on it is not drawn.</p>
<h4>The catalogues</h4>
<p>Movies and Series default to poster grids, because artwork is how a title is recognised.
Live is a list — a channel's artwork is a small wide logo, and a grid of those is
unreadable.</p>
<p>Each browse screen offers a category filter, a search field and a list/grid toggle.
Filtering and searching happen in SQL rather than in memory, which is what keeps search
responsive across a twenty-thousand-entry playlist.</p>
<p>Those search fields each answer for one kind: searching under Movies searches films. The
<a href="/wiki/television#search">single search across all three kinds</a> is on the
television today, and the phone is the side of that pair still to be brought over.</p>
<p>What you see here depends on <a href="/wiki/profiles">who is watching</a>: favourites,
resume points, the shelves you have hidden and the tabs you have switched off all belong to
the profile. Sources and passwords belong to the device.</p>`,
        },
        {
          id: 'accessibility',
          title: 'What a screen reader hears',
          html: `
<p>Playback is the part of the app where a silent screen is genuinely ambiguous — a stream
that is buffering and a stream that has died look identical, and to TalkBack they used to
sound identical too, which is to say like nothing at all.</p>
<p>Both are announced now, as live regions: buffering when the player stalls, and the failure
text when it gives up. On the television the same announcements go out, because a set-top box
has TalkBack too and a remote gives even less to feel around with.</p>`,
        },
        {
          id: 'favourites',
          title: 'Favourites, and why they survive',
          html: `
<p>Favourites are keyed by the provider's own identity, never by database row id. A refresh
deletes and reinserts every row — so every id changes — and a favourite keyed by id would be
destroyed by the next refresh.</p>
<p>This is why favourites live in their own table rather than as a column on the channel
row, and it is the same mechanism that lets a resume point survive a refresh.</p>`,
        },
        {
          id: 'detail',
          title: 'Film and series screens',
          html: `
<p>Opening a film shows its artwork and what your provider says about it: the plot, genre, cast and
running time. With the optional metadata service it also has a score, a certificate and a director.
If there is a stored
position, <strong>Resume</strong> and <strong>Start from the beginning</strong> appear as two
separate buttons rather than one, because rewatching something should not mean resuming and
then seeking backwards.</p>
<p>A series shows its seasons and episodes. Episodes are fetched from your panel per series
and held for the session — they are never stored as rows — so re-opening a series you looked
at a minute ago costs nothing.</p>`,
        },
        {
          id: 'guide',
          title: 'What is on, and what is on later',
          html: `
<p>Long-press a live channel. A sheet opens with <strong>Now</strong> and <strong>Next</strong>,
and under them the rest of the day on a timeline: an hour behind, twelve hours ahead, each
programme drawn as wide as it is long. It opens scrolled to what is playing rather than to the
left edge, because the hour behind is there so the programme on now is whole — not so anybody
has to scroll past it.</p>
<p>A plain tap still plays. That is what a tap means ninety-nine times out of a hundred, and the
guide is the one time in a hundred.</p>
<p>Tap any block to have it written out underneath. A half-hour programme is a narrow block: it
has room for a title and none for a plot.</p>
<p>Two things the shape of the strip tells you that a "now and next" label cannot. <strong>A hole
is drawn as a hole</strong> — a channel that goes off air looks different from a provider that
stopped answering, where stretching the neighbours over the gap would make both look complete.
And <strong>the times are your television's</strong>: everything is stored in UTC and converted
once, at the moment it is drawn, so a panel in another country still reads correctly.</p>
<p>Only the first ask costs a request. The full listing is fetched once per channel per session,
and never while a list is scrolling — see
<a href="/wiki/getting-started#what-costs">what costs a request</a>.</p>`,
        },
        {
          id: 'player',
          title: 'The player',
          html: `
<p>Full-screen playback that keeps the screen awake. Controls fade; a tap brings them back.</p>
<ul>
  <li><strong>Seek</strong> by a configurable interval, and Start Over.</li>
  <li><strong>Aspect modes</strong> — Fit, Fill, Zoom, Stretch.</li>
  <li><strong>Gestures</strong> — drag vertically on the left for brightness, on the right for
    volume.</li>
  <li><strong>Screen lock</strong>, so a pocket or a lap cannot interfere.</li>
  <li><strong>Track selection</strong> for subtitles and audio.</li>
  <li><strong>Playback info</strong> — a see-through panel with the decoder, the frames dropped, the
    buffer and every retry. What would explain a stutter is in amber. It never shows an address or an
    account, so it is safe to photograph for a bug report.</li>
  <li><strong>Subtitle files</strong> — whatever your panel supplies for a film, plus any
    <code>.srt</code>, <code>.vtt</code>, <code>.ass</code> or <code>.ttml</code> you pick off
    the device. A picked file is copied into the app and remembered against the title, so it is
    still there next time and survives the file being moved or renamed.</li>
  <li><strong>Subtitle appearance</strong> — size, colour and the box behind the words, offered
    while a subtitle is actually on screen so the effect is visible as it is chosen. It starts
    from the caption style set in Android's own accessibility settings, and
    <em>Match system</em> goes back to it.</li>
</ul>
<p>Two things worth knowing about subtitle files. The format is read from the file rather than
from its name, because a <code>.txt</code> holding SubRip is common and an extension is a claim
rather than a fact. And <strong>the encoding is detected, not assumed</strong>: an Arabic
<code>.srt</code> in windows-1256 — which is most of them — was a screen of symbols under a
UTF-8 assumption.</p>
<p>Seeking is meaningless on a live stream, so the skip controls are absent there rather than
present and inert.</p>
<p>Playback position is remembered per item, and per episode within a series. It belongs to the account
the title came from, so changing provider does not offer to resume a film you have never opened.</p>`,
        },
        {
          id: 'as-a-remote',
          title: 'The phone as a remote',
          html: `
<p>There are two ways, and for most screens the first is the one you want.</p>
<ul>
  <li><strong><a href="/wiki/quiblo-remote">Quiblo Remote</a></strong>, an app of its own, for Quiblo on
    Android TV, Windows and LG. It writes any language.</li>
  <li><strong>Settings, Phone as a remote</strong>, in this app: a Bluetooth keyboard for a Samsung or any
    television that takes one, with English letters.</li>
</ul>`,
        },
      ],
    },

    {
      slug: 'television',
      title: 'The television app',
      summary:
        'A ten-foot interface driven by a remote: the focus model, the key maps, the player, and what differs from the phone.',
      sections: [
        {
          id: 'shape',
          title: 'The shape of it',
          html: `
<p>A bar across the top: the logo, then Home, Search, Live, Movies, Series and Favourites as words,
with settings and your profile's face at the far end. One soft pill slides to the selected tab and
lifts while the remote is on the bar.</p>
<p>Two of those positions are chosen rather than inherited. <strong>Home is first</strong>, because it is
the one tab whose contents change between one evening and the next. It is where the app opens and where
Back comes to rest: Back from any other tab lands there, and Back again leaves the app.
<strong>Playlists are not on the bar at all</strong>; they are in Settings, because
adding one is a thing done once and the bar is for things done daily.</p>
<p>Home opens on a slider of titles from your own catalogue, and under it what you were halfway through,
<em>Popular Movies</em> and <em>Popular Series</em>, <em>Recently Added</em> and <em>You May Like</em>.
It is the same Home <a href="/wiki/phone-app#browsing">the phone has</a>.</p>
<p>Movies and Series are one horizontally scrolling row per category, stacked vertically, under a
preview of whichever title has the focus: its picture, name, year, score and plot.
That replaces the phone's category <em>filter</em> outright: on a phone you pick a category
and get a grid, on a television every category is on screen and the remote walks through
them. If your provider's categories are more noise than help,
<a href="/wiki/settings-reference#duplicates">one grid instead of shelves</a> collapses them
into a single grid of everything.</p>
<p>Live keeps the list shape, with a category rail down the left.</p>
<p>The bar shown above is the full one. Live, Movies, Series and Favourites can each be
switched off per profile — see <a href="/wiki/settings-reference#tabs">Tabs</a> — while Home,
Search and the settings gear always stay.</p>
<p><a href="/wiki/computers">Computers</a> and <a href="/wiki/lg-and-samsung">LG and Samsung</a> have
these same screens. What is written here holds there unless their own page says otherwise.</p>`,

        },
        {
          id: 'focus',
          title: 'The focus model, and why it is unusual',
          html: `
<p><strong>The tab bar is one focus target, not six.</strong> Moving left and right along it
switches tab immediately, but the switch is driven by the key press rather than by which
label happens to hold focus.</p>
<p>That distinction is the entire reason the bar was rebuilt. With a focusable per tab and
selection following focus, <em>any</em> event that destroyed the focused element in the
content below — opening a form, a spinner appearing, a list emptying — left Compose with no
focus target. It fell back to the first focusable in the tree, which was a tab, which
selected itself. Content could silently change which tab you were on; a viewer saw it as
"the screen flashes and disappears".</p>
<p>The settings gear is a <em>position along the bar</em> for the same reason, and for a
second one found later: an icon that opts out of this model cannot be reached at all. It
sits inside the bar's own focusable, so a focus search walks past it into the content
below. For a while the gear was both wired to nothing <em>and</em> unreachable.</p>`,
        },
        {
          id: 'keys',
          title: 'What the keys do',
          html: `
<p>On a television the key map <em>is</em> the interface, so it is written as a plain,
testable function rather than buried in a modifier.</p>
<h4>In the shell</h4>
<table>
  <thead><tr><th>Key</th><th>Effect</th></tr></thead>
  <tbody>
    <tr><td>Left / Right</td><td>Move along the tabs; past the last one lies the gear</td></tr>
    <tr><td>Down</td><td>Leave the bar for the content</td></tr>
    <tr><td>Centre / Enter</td><td>Enter the content, or open settings when on the gear</td></tr>
    <tr><td>Centre <em>held</em>, on a channel</td><td>Its <a href="/wiki/television#guide">full listing</a>, across the bottom</td></tr>
    <tr><td>Back</td><td>Retreat one step; from any tab, to Home; from Home, exit</td></tr>
  </tbody>
</table>
<p>Back resting on one place is deliberate: a viewer pressing Back repeatedly
is trying to leave, and each press should visibly get closer to it rather than cycling.</p>
<p>On a set in Arabic, Hebrew or Persian the arrows go the way they point, and the players' timelines
run from the left in every language.</p>
<h4>In the player, with nothing on screen</h4>
<table>
  <thead><tr><th>Key</th><th>Live</th><th>Film or episode</th></tr></thead>
  <tbody>
    <tr><td>Centre / Enter / Play-Pause</td><td colspan="2">Play or pause</td></tr>
    <tr><td>Down</td><td colspan="2">Show the controls</td></tr>
    <tr><td>Left / Right</td><td>— (seeking is meaningless)</td><td>Skip by the configured interval</td></tr>
    <tr><td>Up / Channel-Up / Channel-Down</td><td>Zap through the list you came from</td><td>— (the next film is not "the next channel")</td></tr>
    <tr><td>Back</td><td colspan="2">Close the controls first, leave playback second</td></tr>
  </tbody>
</table>
<p>Where a key does nothing, it is left <em>unhandled</em> rather than swallowed, so it falls
through to the system instead of being absorbed by a player that has nothing to do with
it.</p>
<p><strong>With the controls on screen, the arrows belong to them</strong> — see
<a href="/wiki/television#player">the player</a> below. The keys that are not arrows keep
working either way, because a remote's play key means one thing wherever you are looking.</p>`,
        },

        {
          id: 'player',
          title: 'The player',
          html: `
<p>Press <strong>down</strong> and the controls appear: play or pause in the middle of the
screen, the two skips either side of it, and — on an episode — the previous and next episode
outside those. Press <strong>down</strong> again for the row underneath: subtitles, audio,
picture fit and <em>playback info</em>. The D-pad walks between them and the centre button presses
them.</p>
<p>They go away after six seconds without a press, counted from the last press rather than from
when they opened, because they are something to navigate rather than something to read.</p>
<h4>Two ways in, not one</h4>
<p><strong>The remote's own keys still drive playback with nothing on screen.</strong> That is
the fastest way to pause something and there was never a reason to take it away. The buttons
exist because the keys ran out: a remote has keys for about five things, and everything past
those five was arriving through a key that already meant something else — subtitles on a
<em>second</em> press of Down, picture fit on Up, on a film, where zapping happened not to be
using it.</p>
<p>The rule that keeps the two from fighting is a single one: <strong>while the controls are on
screen, the arrows belong to focus and the player answers none of them</strong>. An arrow the
player claims is an arrow focus never sees, and the result would be every button drawn, correct,
and impossible to reach — which is the same fault as a feature with no way in, arrived at from
the other direction.</p>
<h4>Which way each arrow goes is written down</h4>
<p>Compose finds a focus target in a direction by looking at where things are, and the two rows
barely line up: the transport is centred and the options sit against the left margin. Left to
geometry, down from the play button landed on <em>picture fit</em> — the last button of the row
below, because it was the one nearest beneath the middle of the screen — and right off the end
of the options row jumped back up to the previous-episode button. Every button now carries its
own four directions, and the ends of each row refuse to wrap.</p>
<p>That was measured rather than argued: a test walks the whole thing with key events at the
panel's real geometry, which is the only way this project has ever found an unreachable
control.</p>`,
        },

        {
          id: 'episodes',
          title: 'One episode after another',
          html: `
<p>A series travels with the request into the player, so the two outer buttons move along it.
There is no previous button on the first episode and no next on the last.</p>
<p>When an episode ends, a banner slides in at the top right counting down to the next one, with
<strong>Stop</strong> and <strong>Play now</strong> under it. The remote lands on Play now, so
carrying on is one press and reading the credits is two. The count is set under
<a href="/wiki/settings-reference#playback">Settings → Playback</a>, from three seconds to
fifteen, or off — off still offers the next episode and waits for you to choose it. Pressing
back leaves the player and cancels it.</p>
<h4>Two decisions worth stating</h4>
<p><strong>"Next" means next in broadcast order, whatever order the list is sorted in.</strong>
A season shown newest first puts the <em>previous</em> episode in the row below the one playing,
and the order things are watched in is not a display preference.</p>
<p><strong>It does not wrap, and channel zapping does.</strong> A channel list is a ring you
walk round; a series is a thing that finishes. Rolling off the finale into the first episode
would restart a series somebody has just finished — unattended, from a countdown, with nobody
in the room.</p>
<p>The banner is the closest thing this app puts on a television to a modal, and it is
deliberately not one: playback has already stopped so nothing is covered, it takes a corner
rather than the middle, it cannot be arrived at by accident, and both ways out are on screen at
once.</p>`,
        },
        {
          id: 'guide',
          title: 'The programme guide',
          html: `
<p>Hold the centre button on a channel and its listing appears across the bottom of the screen:
an hour behind, twelve ahead, each programme as wide as it is long. Left and right walk it, and
Back closes it.</p>
<p><strong>It is a strip, not a dialog.</strong> This app has never put a modal over a television
screen and this is not the place to start one — the channel list stays visible behind the panel,
dimmed, so the listing is still attached to the thing it belongs to.</p>
<p>It opens on the programme playing rather than at the left edge, so the remote has something
to do the moment it appears. <strong>What is on now is said, not only drawn</strong>: a marker
line is invisible to somebody three metres away reading whichever block has focus, so the block
carries its own mark and the header says it in words, alongside the times and the plot. A block
is only as wide as the programme is long, and a half-hour one has room for a title and nothing
else — the header is where a listing is actually read.</p>
<p>The arithmetic behind it is the phone's, unchanged. Only the drawing differs, which is
<a href="/wiki/architecture-overview#no-forking">the rule about not forking</a> applied one level below
the ViewModels.</p>`,
        },
        {
          id: 'search',
          title: 'Search',
          html: `
<p><strong>One search across live channels, films and series at once</strong>, rather than a
box on each of the three. A viewer looking for a title does not know which shelf their
provider filed it on — panels routinely list the same film as a film <em>and</em> as a
one-episode series — and a search that answers for one kind is a search that appears to have
found nothing.</p>
<p>Results come back grouped by kind, as rows, using the same poster rows the catalogue tabs
use. Nothing is asked of your provider: search runs against what is already on the device.</p>
<p>The field is at the top left, with a light travelling round it while it waits. <strong>Include
TV</strong>, beside it, takes live channels in or leaves them out.</p>
<h4>Advanced</h4>
<p>Behind <strong>Advanced</strong> is a filter by genre and by year — a second question about the catalogue
rather than part of the first, so it stays out of the way until asked for. It is built from
whatever film and series information has already been cached, so it costs nothing and lists
only genres your own catalogue actually contains: offering "Western" to a library holding
none is a control that can only disappoint.</p>
<p>Alongside it sits a <strong>coverage figure</strong> — how much of your catalogue has been
described so far. It is on screen rather than hidden because a genre filter running against a
tenth of a library is telling less than the whole truth, and silently omitting nine films in
ten is worse than saying so. <a href="/wiki/settings-reference#scan">Describing the
catalogue</a> is what raises it.</p>`,
        },
        {
          id: 'settings',
          title: 'Settings on a television',
          html: `
<p>Every setting the phone has, except two — plus a few things the phone reaches elsewhere or has no
use for.</p>
<p><strong>Two tabs at the top: Profile and App.</strong> The same split the phone has, for the
same reason — a television is the one device where "whose setting is this?" has more than one
answer. Walk right along the two chips to change halves, and down to enter whichever one is
showing. See <a href="/wiki/settings-reference#two-halves">the settings reference</a>.</p>
<p><strong>Playlists live here</strong>, rather than on the tab bar, and so does
<strong>Switch profile</strong>. Both are things a viewer does rarely, and the bar is
expensive: every position on it is one more press between somebody and what they came to
watch. Playlists sit under <strong>App</strong> and the profile row under
<strong>Profile</strong>. <a href="/wiki/quiblo-remote#pair">Quiblo Remote</a> has its page under App
too.</p>
<p><strong>Which tabs the bar draws is a setting here too.</strong> Live, Movies, Series and
Favourites can each be switched off, per profile — see
<a href="/wiki/settings-reference#tabs">Tabs</a>.</p>
<p><strong>Theme mode and dynamic colour are deliberately absent.</strong> The television
theme is always dark by design — a television is watched at a distance in a dim room — and a
television has no wallpaper for a dynamic palette to be drawn from. Both controls would
change nothing on screen, and after
<a href="/wiki/what-we-learned#audit">the feature audit</a> we treat a control that does
nothing as worse than an absent one.</p>
<p>Text entry — the metadata key, and renaming a category — works with the on-screen keyboard
up, which is harder than it sounds. See below.</p>`,
        },
        {
          id: 'ime',
          title: 'The keyboard trap',
          html: `
<p>Text entry on a television meets two separate problems, and only one is obvious.</p>
<p><strong>Keyboard down.</strong> A Compose text field treats the D-pad's up and down as
cursor movement within the text, so focus enters a field and never comes out. Intercepting
those keys before the field sees them fixes it.</p>
<p><strong>Keyboard up — the one that was broken.</strong> The IME takes the D-pad for itself,
because that is how a viewer moves around the on-screen keys. So the interception above
never runs at all, and every field typed goes into whichever field was focused when the
keyboard first appeared — silently, appending to whatever was already there. Filling in a
four-field form produced one field containing everything.</p>
<p>The way out is the keyboard's own action key: it becomes "next field" on every field but
the last, and "done" on the last, where it dismisses the keyboard so the buttons underneath
become reachable.</p>
<p><strong>Or skip the remote.</strong> <a href="/wiki/set-up-from-your-phone">A QR code</a> puts the
whole form on your phone, and <a href="/wiki/quiblo-remote">Quiblo Remote</a> types into any field on
the television with your phone's keyboard.</p>`,
        },
        {
          id: 'not-on-tv',
          title: 'What the television deliberately lacks',
          html: `
<p>Stated so nobody implements them by reflex: brightness and volume gestures, screen lock
and touch affordances. Their television equivalents are either the
remote's own hardware keys or nothing at all.</p>
<p>Rotation does not apply — the activity is locked to landscape.</p>`,
        },
      ],
    },

    // The phone beside the big screen, and the big screens that are not Android. After the
    // television page, because every one of them leans on it.
    SET_UP_FROM_PHONE,
    QUIBLO_REMOTE,
    COMPUTERS,
    LG_AND_SAMSUNG,

    {
      slug: 'settings-reference',
      title: 'Settings reference',
      summary: 'Every setting, what it changes, and where it is stored.',
      sections: [
        {
          id: 'two-halves',
          title: 'Profile and App',
          html: `
<p>Settings opens on two tabs, and the split is the whole answer to a question the screen used
to leave open: <em>whose setting is this?</em></p>
<ul>
  <li><strong>Profile</strong> — everything you choose. Theme, playback tuning, subtitles,
    hidden writing systems, hidden and renamed categories, the merge switches, channel logos,
    the player's ambient light, and which tabs you see. Switching profile redraws the app
    immediately.</li>
  <li><strong>App</strong> — the device. Playlists and accounts, the
    <a href="/wiki/quiblo-remote">remote</a>, the Movie Database key and its catalogue
    scan, backup and restore, the update check, the playback log, licences and the version
    number.</li>
</ul>
<p>Before 2026-08-24 everything on this page was shared by everybody using the device, while
favourites and resume points were not — with nothing on screen saying where the line fell.
<a href="/wiki/profiles#what-they-are">Who is watching</a> sets out the division in full.</p>`,
        },
        {
          id: 'tabs',
          title: 'Tabs',
          html: `
<p>Four tabs can be switched off, per profile: <strong>Live TV</strong>,
<strong>Movies</strong>, <strong>Series</strong> and <strong>Favourites</strong>. An M3U with
no films shows a Movies tab that opens on nothing, and a household that never watches series
still walks past Series to reach Films every evening.</p>
<p>Three things it deliberately does not do:</p>
<ul>
  <li><strong>Search, Sources and the television's Home cannot be hidden.</strong> Two of them
    are the only way to reach something that is not on a shelf; hiding the third would leave
    the app opening on a tab it has been told not to draw.</li>
  <li><strong>The last visible tab will not switch off.</strong> The control refuses rather
    than greying out, because which one is last changes as you switch the others.</li>
  <li><strong>It is not a lock.</strong> Hiding a tab is a preference, not parental control —
    anybody can switch it back on. See <a href="/wiki/profiles#no-pin">No PIN</a>.</li>
</ul>
<p>Hiding the tab you are currently on moves you to a visible one rather than leaving a screen
with no way back to it.</p>`,
        },
        {
          id: 'duplicates',
          title: 'Duplicate titles, and shelves',
          html: `
<p>Two switches, and the second only appears once the first is on.</p>
<table>
  <thead><tr><th>Setting</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>Merge duplicate titles</td><td>A provider that carries one film in SD, HD, FHD and 4K sends four rows. On, the catalogue, search, the recently-added row and the category counts show it once, and the copies are offered on the film's own screen. Films and series only: a channel has no such screen, so channels are never merged</td></tr>
    <tr><td>One grid instead of shelves</td><td>Those same four copies are usually filed under four categories — <code>FILMS HD</code>, <code>FILMS 4K</code>, <code>FILMS AR</code>. On, the shelves go and the whole kind is one grid</td></tr>
  </tbody>
</table>
<p>Both are off by default, because both <em>hide</em> rows a provider sent, and hiding rows
nobody asked to hide is how somebody comes to believe their account is missing something.</p>
<p>The second is hidden rather than greyed out while the first is off. Collapsing the shelves
without merging the copies would give you one grid in which every film appears four times in a
row — the worst of both settings, and not a state worth offering.</p>`,
        },
        {
          id: 'updates',
          title: 'Checking for updates',
          html: `
<p>Quiblo has no store behind it, so nothing would otherwise tell
you that the build on your television is eight months old.</p>
<p><strong>Check on launch</strong>, under the App tab, is on by default. Once each time the
app opens it asks our own GitHub releases page whether a newer version exists. If there is
one, you get <em>Update now</em> or <em>Later</em>; the television downloads it and verifies
the published checksum before handing it to the system installer, and the phone opens the
releases page in a browser — it holds no install permission and deliberately never will. A computer
opens the page too, and hears only of releases that have a file for computers. LG and Samsung let no
app install another version of itself, so there is no check there.</p>
<p>Four things about it are decisions rather than details:</p>
<ul>
  <li><strong>Off means no request.</strong> Not a hidden answer — nothing goes out at all.</li>
  <li><strong>Nothing about you is sent.</strong> It is a plain request for a public file. No
    identifier, no device information, no body; your version is compared on the device.</li>
  <li><strong>Silence when there is nothing to say.</strong> Up to date, offline and
    unreachable show nothing at all. Those answers belong to the
    <em>Check now</em> button further down the same page, where you asked for them.</li>
  <li><strong>Once per launch.</strong> Switching profile or backing out to the home screen
    does not ask again.</li>
</ul>
<p>There is no "skip this version". Dismissing an update means <em>not now</em>, and a switch
recording which release you said no to is a second setting you could never find again to
undo.</p>`,
        },
        {
          id: 'playback',
          title: 'Playback',
          html: `
<table>
  <thead><tr><th>Setting</th><th>Values</th><th>What it does</th></tr></thead>
  <tbody>
    <tr><td>Skip interval</td><td>5, 10, 15, 30 seconds</td><td>How far the skip controls move, on both apps</td></tr>
    <tr><td>Buffering</td><td>Low, Balanced, High</td><td>How much the player buffers ahead. Low starts faster and is more fragile on a poor connection; High is the reverse</td></tr>
    <tr><td>Maximum quality</td><td>Unlimited, 8, 4, 2 Mbps</td><td>Caps the bitrate the player will select on an adaptive stream. Useful on metered or slow connections</td></tr>
    <tr><td>Match frame rate <em>(Android television)</em></td><td>On, Off</td><td>Moves the screen to a refresh rate the film divides evenly while it plays, so pans are smooth, and back when you leave. The screen may go black for a moment as it changes. On by default</td></tr>
    <tr><td>Start the next episode after <em>(television)</em></td><td>Off, 3, 5, 10, 15 seconds</td><td>How long the <a href="/wiki/television#episodes">end-of-episode banner</a> counts down before starting the next one. Off still offers it and waits for you to choose</td></tr>
  </tbody>
</table>
<p>All of them are stored in DataStore and read by the player as a flow, so a change applies
without a restart. Buffering applies to the next stream you open.</p>
<p>The last two are on the television only, because only the television player moves between episodes
so far and only a television has a refresh rate worth matching. A setting shown on an app it does not
affect is the thing
<a href="/wiki/what-we-learned#audit">the feature audit</a> taught us to remove, so it stays off
the phone until the phone can honour it.</p>`,
        },
        {
          id: 'live-format',
          title: 'Live channels: Automatic, HLS or TS',
          html: `
<p>On each Xtream account, beside its name in the list of sources. <strong>Automatic</strong> asks for
HLS when your provider says the account may have it, and for TS otherwise. HLS is the steadier of the
two on a poor connection.</p>
<p>Change it only if every live channel fails and your provider tells you which one to use. It is there
for the provider that says one thing and serves another.</p>`,
        },
        {
          id: 'playback-log',
          title: 'Playback log',
          html: `
<p>Under <strong>App</strong>: the last twenty times a stream failed, and
<a href="/wiki/troubleshooting#verdict">whose side the problem was on</a>. It is kept in memory only. It
is gone when the app closes, and nothing in it is sent anywhere.</p>`,
        },
        {
          id: 'appearance',
          title: 'Appearance (phone only)',
          html: `
<table>
  <thead><tr><th>Setting</th><th>Values</th></tr></thead>
  <tbody>
    <tr><td>Theme</td><td>System, Light, Dark</td></tr>
    <tr><td>Match my wallpaper</td><td>Off, On — Material You, taking the palette from the wallpaper. Off by default, which keeps the app's own colours. Android 12 and later</td></tr>
  </tbody>
</table>
<p>Neither exists on the television. See <a href="/wiki/television#settings">above</a>.</p>
<p>Both belong to the profile, so two people on one phone can have different themes.</p>`,
        },
        {
          id: 'categories',
          title: 'Categories',
          html: `
<p>Providers name their categories however they like, and a large account can have hundreds.
Three local edits are offered, per content kind:</p>
<ul>
  <li><strong>Hide</strong> — the category disappears from browsing. Nothing is deleted.</li>
  <li><strong>Rename</strong> — a local display name.</li>
  <li><strong>Move</strong> — up or down the list, ahead of your provider's order.</li>
</ul>
<p>All three are local only; nothing is sent anywhere. The provider's original title stays the
storage key, so an edit reattaches after every refresh rather than being lost with the row
ids. A blank rename removes the override rather than storing one that says nothing.</p>
<p><strong>Hiding means hidden.</strong> A hidden category's titles are gone from browsing, from
the television's rows and from the recently-added row, not merely from the list of categories.
Until 2026-08-24 they were only gone from that list, which made the setting look as though it
did nothing.</p>
<p><strong>Except in Favourites.</strong> A title you starred stays starred and stays visible
even if you later hide the shelf it came from. Hiding a category filters the catalogue; it
never removes something you picked by hand.</p>
<p>Search omits hidden categories too, unless <em>Include hidden</em> is switched on in
<a href="/wiki/television#search">advanced search</a>.</p>
<p>Every edit belongs to the profile that made it, so two people on one television can hide
different shelves.</p>`,

        },
        {
          id: 'metadata',
          title: 'Film and series information',
          html: `
<p><strong>Optional, off unless you supply a key.</strong> What your provider says about a film is
shown without one. With a key from The Movie Database,
poster tiles gain a score and detail screens gain a plot where there was none, genres, a certificate,
the director or creator, and a cast list. It also fills in artwork where your provider gave
none, or gave a link that no longer works, and it is what the popular and suggested shelves on Home
are made with.</p>
<p>Your key is yours, and the service rate-limits per key, so the app is careful with it:
answers — <em>including "no match"</em> — are cached in the database across launches, requests
are made per tile that has actually been on screen rather than per category opened, and they
pass a token bucket that holds the sustained rate to eight a second.</p>
<p>A <em>failure</em> is never cached. "Nothing matches this title" is an answer worth
remembering; "I could not ask" is not one, and writing it down as though it were is how a
catalogue ends up permanently described as empty.</p>
<p>If you would rather not wait for the cache to fill a tile at a time, you can
<a href="/wiki/settings-reference#scan">describe the whole catalogue</a> in one go.</p>
<p>Provider artwork wins as long as it loads. The service only fills a gap, because a panel's own cover is
the cover for the thing it is serving, and second-guessing it is how a grid ends up showing
the wrong film's poster.</p>`,
        },
        {
          id: 'scan',
          title: 'Describing the whole catalogue',
          html: `
<p>Ordinarily film and series information arrives a tile at a time, for things you have
actually looked at. That is the right default — it costs nothing for a library you never
open — but it leaves the <a href="/wiki/television#search">genre filter</a> knowing only the
corners of your catalogue you have already walked past.</p>
<p><strong>Describe catalogue</strong>, under film and series information, asks about
everything in one go. It appears once a key has been accepted, and it shows what it is doing
while it runs: a progress bar, the number described so far out of the total, and how many of
them The Movie Database holds nothing for.</p>
<table>
  <thead><tr><th>What it costs</th><th></th></tr></thead>
  <tbody>
    <tr><td>Requests to your IPTV provider</td><td><strong>None.</strong> It reads the catalogue already on the device</td></tr>
    <tr><td>Requests to The Movie Database</td><td>One per title not already cached, paced at eight a second</td></tr>
    <tr><td>Titles already cached</td><td>Skipped — including the ones cached as "no match"</td></tr>
  </tbody>
</table>
<p>Three properties make it safe to press:</p>
<ul>
  <li><strong>It stops itself.</strong> If the service asks us to slow down, or rejects the
    key, the scan stops asking rather than grinding on. It says which of those happened,
    because waiting fixes one and nothing fixes the other.</li>
  <li><strong>It resumes.</strong> Everything fetched before it stopped is cached and
    counted, so starting again carries on from there rather than from the beginning. The same
    is true if you cancel.</li>
  <li><strong>Failures are never written down.</strong> A title that could not be asked about
    is left unknown, not recorded as having no match. Caching a rate limit as an answer would
    poison a catalogue for a fortnight and leave the genre filter confidently empty.</li>
</ul>
<p>The key is yours, so the pacing matters beyond this app: a throttled key is throttled for
everything else you use it for.</p>`,
        },
        {
          id: 'profiles-setting',
          title: 'Who is watching',
          html: `
<p>Shows the current profile and offers <strong>Switch profile</strong>, which returns you to
the chooser, and <strong>Manage profiles</strong>, where one is renamed, given another face or
deleted. Adding a profile happens in the chooser itself.</p>
<p>It sits at the top of the <strong>Profile</strong> tab, because everything under that tab
belongs to whoever it names. What is left on the <strong>App</strong> tab is shared by everyone
using the device. <a href="/wiki/profiles">Who is watching</a> sets out the whole division, and
what guest does differently.</p>`,
        },
        {
          id: 'logos',
          title: 'Channel logos',
          html: `
<p>Also optional and also off by default. Fills in artwork for live channels whose playlist
supplied none, from a public reference list.</p>
<p>Off by default is not a UI preference here — it is the "never phones home" invariant. A
clean install talks to nothing but the hosts you typed until you say otherwise.</p>
<p>It costs one download of a single index file, cached to the database, rather than a request
per channel.</p>
<p>The switch belongs to the profile; the downloaded index belongs to the device, because it is
one file everybody shares. Switching it off drops that file, which is the point — turning this
off is asking the app to stop holding a third party's data, not asking it to stop looking at
it for you alone.</p>`,
        },
        {
          id: 'backup',
          title: 'Backup and restore',
          html: `
<p>Export writes a JSON file wherever you choose through the system document picker — no
storage permission is involved. Import reads one back. The Android apps have it; the programs for
computers, LG and Samsung do not yet.</p>
<p>Two properties worth knowing:</p>
<ul>
  <li><strong>Passwords are never written to the file.</strong> The screen says so, and you
    re-enter them after importing. This is the credentials invariant holding across the
    export path.</li>
  <li><strong>A backup from a newer version is refused by name</strong>: "That backup was
    written by a newer version of Quiblo (format 99, this build reads 1)." Naming both
    versions is deliberate — a user told only "wrong format" has nothing to act on.</li>
</ul>
<p>Importing your own export is idempotent: "Nothing to restore — everything in that file is
already set up."</p>`,
        },
      ],
    },
    {
      slug: 'troubleshooting',
      title: 'When something looks wrong',
      summary:
        'The failures we see most, and how to tell an app bug from a provider one.',
      sections: [
        {
          id: 'first',
          title: 'Check this first',
          html: `
<p>Most reports we get are one of these, and few of them are bugs in the app.</p>
<table>
  <thead><tr><th>What you see</th><th>Usually</th></tr></thead>
  <tbody>
    <tr><td>Movies and Series tabs are empty</td><td>The source is an M3U. An M3U cannot say what kind of thing an entry is, so everything parses as Live. Films and series need Xtream.</td></tr>
    <tr><td>No programme information anywhere</td><td>Also an M3U — the format carries no schedule at all.</td></tr>
    <tr><td>"Cannot refresh", and details fail too</td><td>The provider is refusing the account. See below.</td></tr>
    <tr><td>A stream buffers or will not start</td><td>The provider, the connection, or a format we do not support. Try another channel first — if every channel fails, it is not the stream. Both players name the reason rather than hanging: unreachable, timed out, unsupported format, DRM, or gone.</td></tr>
    <tr><td>Artwork missing on live channels</td><td>The playlist supplied none. Optional logo lookup fills these in, and is off by default.</td></tr>
    <tr><td>The genre filter is empty, or lists very little</td><td>Genres come from film and series information, which is off until you supply a key, and then fills in for titles you have looked at. <a href="/wiki/settings-reference#scan">Describe the catalogue</a> to fill it in one go.</td></tr>
    <tr><td>Quiblo is on the television and not in its launcher</td><td>That is the phone's APK. <a href="/wiki/downloads#which-apk">Take the <code>-tv</code> one</a>.</td></tr>
    <tr><td>The page behind the QR code does not open</td><td>The phone's browser is kept off your own network. <a href="/wiki/set-up-from-your-phone#blocked">Four things to look at</a>.</td></tr>
    <tr><td>The phone does not find the television</td><td>Quiblo has to be open there, on its <em>Quiblo Remote</em> page. <a href="/wiki/quiblo-remote#trouble">The rest of the list</a>.</td></tr>
    <tr><td>Your favourites have vanished</td><td>Check <a href="/wiki/profiles">who is watching</a>. Favourites belong to a profile, and a guest session keeps none of them.</td></tr>
  </tbody>
</table>`,
        },
        {
          id: 'verdict',
          title: 'What the error screen tells you',
          html: `
<p>When a stream fails, Quiblo says <em>Checking why…</em> and then names a side, with one sentence and
one thing to do:</p>
<table>
  <thead><tr><th>Side</th><th>For example</th></tr></thead>
  <tbody>
    <tr><td>Your connection</td><td>This device is not connected to the internet.</td></tr>
    <tr><td>Your subscription</td><td>Your subscription ended on 2 October. Your account is already in use on 2 of 2 allowed screens.</td></tr>
    <tr><td>Your provider</td><td>Your provider's server is not responding. This channel is not broadcasting right now.</td></tr>
    <tr><td>Quiblo</td><td>Quiblo hit an error playing a working stream. This is a bug in Quiblo.</td></tr>
  </tbody>
</table>
<p><strong>It never guesses.</strong> When the evidence does not settle it, it says <em>Not sure</em> and
shows what it found. Underneath is one line of detail for a report, with the host and never the username,
the password or the path. The last twenty are in
<a href="/wiki/settings-reference#playback-log">the playback log</a>.</p>`,
        },
        {
          id: 'blocked',
          title: 'When a provider stops answering',
          html: `
<p>Panels run anti-flood firewalls, and when one decides an account is asking too often it
stops answering the API entirely — while streams keep playing. That combination is the
signature: <strong>you can watch what you already loaded, but nothing will refresh</strong>.</p>
<p>We hold the app to a strict request budget so it cannot cause this — see
<a href="/wiki/getting-started#what-costs">what costs a request</a> — and when a panel refuses,
the app stops asking <em>that provider</em> for fifteen minutes rather than hammering it. Your other
accounts are not held up. That backoff survives a
restart on purpose: force-stopping the app does not clear it, because doing so is exactly what
turns a short block into a long one.</p>
<p>If you hit one, the honest answer is to wait it out or speak to the provider. There is
nothing to fix in the app while it is active, and "failed to load details" is expected rather
than a second bug.</p>`,
        },
        {
          id: 'evidence',
          title: 'Telling an app bug from a provider one',
          html: `
<p>Two checks separate them quickly.</p>
<ul>
  <li><strong>Does it fail outside the app?</strong> If the same account fails from a plain
    HTTP request on the same network, the app is not involved.</li>
  <li><strong>Does it fail for every item, or one?</strong> A single stream that will not play
    is usually that stream. Everything failing at once is the account, the connection, or
    us.</li>
</ul>
<p>If you are reporting something to us, the most useful things you can include are: which
build (phone, television, computer, LG or Samsung), what kind of source, whether it is one item or all
of them, and whether anything changed just before it started. For something that plays badly, a
photograph of <strong>playback info</strong> in the player says more than a description. Please never
paste a URL that contains your
username and password — we do not want them, and the app never logs them.</p>`,
        },
        {
          id: 'reset',
          title: 'Starting clean without losing your setup',
          html: `
<p>Export your configuration first — Settings, then Backup. The file records your sources and
favourites, and deliberately <strong>not</strong> your passwords, so you re-enter those after
importing.</p>
<p>Then remove and re-add the source, or reinstall. Importing the file restores what it holds,
and importing your own export twice is harmless: the app tells you there was nothing left to
restore rather than duplicating anything.</p>`,
        },
      ],
    },
  ],
};
