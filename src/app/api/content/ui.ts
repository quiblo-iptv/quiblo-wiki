import type { ApiPackage } from '../api.model';

export const UI_PACKAGES: readonly ApiPackage[] = [
  {
    id: 'feature-viewmodels',
    module: ':feature:*',
    packageName: 'dev.quiblo.feature.*',
    layer: 'feature',
    summary: 'The ViewModels, and the state they expose. Shared by the phone and the television.',
    detail: `
<p>These hold no Compose types, which is what lets the television reuse every one of them
unchanged. <strong>Do not fork them.</strong> The moment there are two
<code>BrowseViewModel</code>s, a fix to the guide-request guards has to be made twice and the
second will be forgotten — which is how the panel block comes back.</p>
<p>Each exposes one immutable state object rather than several independent streams, so a
screen cannot render a half-updated combination.</p>`,
    types: [
      {
        name: 'BrowseViewModel',
        kind: 'class',
        summary: 'Drives Live, Movies, Series and Favourites — one implementation, not four.',
        detail: `
<p>Parameterised by a <code>BrowseFeed</code> (a kind plus a favourites flag). The screens
differ in what they show, not in how they behave.</p>
<p>It carries the prefetch guards, and they are the easiest thing in the project to break by
accident:</p>
<ul>
  <li><code>onRowVisible</code> fetches a guide entry — <strong>only for live channels</strong>.
    Series carry a <code>providerStreamId</code> too, so without the kind check, scrolling the
    Series tab fires a guide request per row that can only ever come back empty.</li>
  <li><code>onPosterVisible</code> fetches a score — and deliberately does <em>not</em> fetch a
    guide, because a poster shows no programme and a grid holds several times more items than
    a list.</li>
  <li>Requests are remembered per session, so re-composition while scrolling does not re-ask.</li>
</ul>`,
        members: [
          { name: 'uiState', summary: 'One BrowseUiState: items, categories, filter, guide, scores, artwork, history.' },
          { name: 'onRowVisible(channel)', summary: 'Called when a list row settles. Live only.' },
          { name: 'onPosterVisible(channel)', summary: 'Called when a poster settles. Films and series only.' },
          { name: 'selectCategory(title) / search(text)', summary: 'Filter and search, both resolved in SQL.' },
          { name: 'channelForHistory(entry)', summary: 'Resolves a history entry back to a playable row. Null when the provider has dropped the title.' },
          { name: 'scheduleFor(channel)', summary: "One channel's listing across the window a timeline draws, straight from storage." },
          { name: 'requestFullGuide(channel)', summary: 'Asks the provider for the whole listing. Live only, once per channel per session, and never from a scroll.' },
        ],
      },
      {
        name: 'BrowseUiState',
        kind: 'data class',
        summary: 'Everything a browse screen renders, as one object.',
        detail: `
<p><code>isLoading</code> and <code>hasSource</code> are separate fields deliberately. They
were conflated once, so every browse screen opened by telling the user to add a playlist —
including when they had one and it was still loading. Advice that is wrong for the first
second is worse than a spinner.</p>`,
      },
      {
        name: 'GuideTimeline / GuideBlock',
        kind: 'data class',
        summary: "One channel's listing laid out against elapsed time, by guideTimeline(). No Compose in it, on purpose.",
        detail: `
<p>Both apps draw a timeline and neither draws it the same way — a phone scrolls it under a
finger, a television walks it with a D-pad — but where each programme sits, how wide it is and
which one is on now are the same answers on both. So they are decided here, in a plain function,
and each app turns the fractions into its own drawing.</p>
<p>The cases it exists to get right are the ones a provider actually sends: listings that
overlap (the earlier one keeps its ground), listings with holes (a hole is a block, so a
timeline missing an hour does not look complete), and programmes that began before the window
(clipped, never dropped). <code>isNow</code> is carried per block rather than left to a marker
line, because a viewer three metres from the screen is reading whichever block has focus.</p>`,
        members: [
          { name: 'guideTimeline(programmes, now, hoursBehind, hoursAhead)', summary: 'Lays a listing out across the window. An hour behind and twelve ahead by default.' },
          { name: 'guideWindow(now, …)', summary: 'The window itself, so the query and the drawing cannot disagree about it.' },
          { name: 'GuideBlock.nowFraction / isNow', summary: 'Where the marker goes, and which block is playing. Null fraction when the window does not contain now.' },
        ],
      },
      {
        name: 'SearchViewModel',
        kind: 'class',
        summary: 'One search across every kind, and the genre filter beside it.',
        detail: `
<p>Deliberately one screen rather than a search box on each of Live, Movies and Series. Panels
routinely list the same film as a film <em>and</em> as a one-episode series, so a search that
answers for one kind is a search that appears to have found nothing.</p>
<p>Keystrokes are debounced and the latest question cancels the previous one — the repository's
reads are one-shot precisely so a term already moved past is not still being answered.</p>
<p>It reuses <code>BrowseViewModel</code>'s guards for poster scores rather than reinventing
them: a re-composed row must not re-ask, and concurrent lookups are capped.</p>`,
        members: [
          { name: 'uiState', summary: 'One SearchUiState. isActive is what moves the field off the middle of the screen.' },
          { name: 'coveragePercent', summary: 'How much of the catalogue is described. Shown, not hidden — a filter is only as complete as its cache.' },
        ],
      },
      {
        name: 'ProfilesViewModel',
        kind: 'class',
        summary: 'The chooser: listing profiles, adding one, and starting a guest session.',
        detail: `
<p>Shared by both apps' choosers and both settings screens, so "who is watching" cannot mean
two different things on one device.</p>`,
      },
      {
        name: 'PlayerViewModel',
        kind: 'class',
        summary: 'Loads an item into the player and records where the viewer got to.',
        detail: `
<p><code>load</code> is the single entry point for three different things, and its arguments
are what distinguish them. A live channel needs only an id. A film needs an id, and a
<em>nullable</em> start position — null means "wherever it was left", zero means the viewer
chose to start again, and collapsing the two makes "start from the beginning" impossible to
express. An episode additionally needs its stream URL and its season and episode numbers,
because an episode is never a row and the player cannot derive them from a URL.</p>`,
        members: [
          { name: 'load(channelId, customUrl?, customTitle?, startPositionMillis?, seasonNumber?, episodeNumber?)', summary: 'Prepares playback. Guarded so a recomposition does not restart a stream already playing.' },
          { name: 'skipBy(direction)', summary: 'Moves by the configured interval, clamped so a rewind cannot run past the start.' },
          { name: 'controllerHandle()', summary: 'The controller, for attaching a video surface.' },
        ],
      },
      {
        name: 'MovieDetailViewModel / MovieDetailUiState',
        kind: 'class',
        summary: "A film's artwork, plot, score, resume point and favourite state.",
        detail: `
<p><code>isEnriching</code> exists because "not asked yet" and "asked, and there is nothing"
look identical in the data and must not look identical on screen. Without it the screen
asserted "no description" for the moment before the answer arrived, which reads as a wrong
answer rather than a pending one.</p>
<p><code>canResume</code> ignores positions under ten seconds — below that, offering Resume as
a distinct choice is noise.</p>`,
      },
      {
        name: 'SeriesDetailViewModel / SeriesDetailUiState',
        kind: 'class',
        summary: 'Seasons, episodes, and the episode a viewer was last on.',
        detail: `
<p><code>resumeEpisode</code> is the most recently <em>watched</em> episode, not the
furthest-through one. Resume keys are episode stream URLs, because that is what the player
records against when handed a custom URL.</p>`,
      },
      {
        name: 'SourcesViewModel / AddSourceState',
        kind: 'class',
        summary: 'Adding, refreshing and deleting sources.',
        detail: `
<p><code>addM3uSource</code> and <code>addXtreamSource</code> return whether the input was
accepted. A caller needs to know: the television form used to close on a rejected save,
leaving no source, no message and nothing to distinguish that from never having pressed the
button.</p>`,
      },
      {
        name: 'SettingsViewModel / BackupUiState',
        kind: 'class',
        summary: 'Every setting, plus category editing and backup.',
        detail: `
<p>Reused whole by the television, so a setting means the same thing on both apps and can only
be wrong in one place.</p>`,
      },
    ],
  },

  {
    id: 'app-tv',
    module: ':app-tv',
    packageName: 'dev.quiblo.tv',
    layer: 'app',
    summary: 'The television assembly and all of its UI.',
    detail: `
<p>There are no <code>:feature-tv:*</code> modules: there is one consumer, and a module per
screen would be structure without benefit.</p>
<p>Navigation is a hand-rolled sealed overlay state rather than Navigation-Compose. That is
deliberate — the tab bar's focus model was hard-won, and a navigation library's own focus
restoration is the most likely thing to undo it.</p>`,
    types: [
      {
        name: 'TvOverlay',
        kind: 'sealed interface',
        summary: 'What is drawn over the shell: playing, a film, a series, or settings.',
        detail: `
<p>One piece of state rather than four booleans, because the states are exclusive. Four flags
can express "playing and in settings", which is not a thing, and the code would have to keep
proving it never happens.</p>`,
      },
      {
        name: 'TvPlaybackRequest',
        kind: 'sealed interface',
        summary: 'What the player was asked to play: a live channel, a film, or an episode.',
        detail: `
<p>The three cases exist because they are genuinely three things, and flattening them into "a
Channel and a list" was a reported bug. A film got the channel keys mapped to "zap to the next
film", the controls announced it as live, and a series — whose row carries no episode stream —
was asked to play a URL that plays nothing.</p>
<p>Making the distinction a type means the player cannot be handed a series by accident and
cannot forget to pass an episode's URL: there is no shape of this class that expresses either
mistake.</p>`,
        members: [
          { name: 'Live', summary: 'Carries the queue it was chosen from, because zapping needs it and the player cannot know it.' },
          { name: 'Film', summary: 'Carries a nullable start position — null resumes, zero restarts.' },
          { name: 'Episode', summary: "Carries the stream URL and the numbering, neither of which is derivable from the series row, plus the whole run of the series and where this episode sits in it." },
          { name: 'zappedBy(direction)', summary: 'The channel that many steps away, wrapping. Live only.' },
          { name: 'steppedBy(direction)', summary: 'The neighbouring episode, or null at either end. It does not wrap — a channel list is a ring, a series is a thing that finishes.' },
          { name: 'hasNext / hasPrevious', summary: 'Whether there is an episode either side, so the player draws a button only where one leads somewhere.' },
        ],
      },
      {
        name: 'TvPlayerControls',
        kind: 'class',
        summary: 'The player as focusable buttons: play in the middle, seeks either side, episode steps outside those, and options underneath.',
        detail: `
<p>It replaced a readout. The remote's own keys still drive playback with nothing on screen —
that is the fastest way to pause something — but a remote has keys for about five things, and
every feature past those five was arriving on a key that already meant something else.</p>
<p><strong>Each button carries its own four directions.</strong> Compose finds a focus target by
looking at where things are, and the two rows barely line up: left to geometry, down from the
play button landed on the options row's <em>last</em> button, and right off the end of that row
jumped back up to the transport. Measured with a D-pad walk at the panel's real geometry, not
argued.</p>
<p>Nothing changes size on focus. A focused control that grows reports a rectangle that moves
every frame while the animation runs, and that has already cost this project four wrong answers
about a shaking catalogue.</p>`,
        members: [
          { name: 'TvControlsState', summary: 'Everything the controls draw from — one value rather than a dozen parameters that stopped saying which is which.' },
          { name: 'TvControlActions', summary: 'What the buttons do. The screen supplies them; this file only decides where they sit.' },
        ],
      },
      {
        name: 'TvNextEpisodeBanner',
        kind: 'class',
        summary: 'The end of an episode, and the offer of the next one on a countdown.',
        detail: `
<p>It slides in from the right because it arrives on its own: something appearing unasked has to
be seen arriving, or a viewer looks up at a countdown already at two with no idea what started
it. Focus lands on <em>Play now</em>, so carrying on is one press.</p>
<p>The closest thing this app puts on a television to a modal, and deliberately not one —
playback has already stopped so nothing is covered, it takes a corner rather than the middle,
it cannot be arrived at by accident, and both ways out are on screen at once.</p>`,
        members: [
          { name: 'shouldOfferNextEpisode(request, status, isDismissed)', summary: 'When the offer appears. A plain function, because every mistake it can make is silent — offering one for a film, at the end of a series, again after a refusal, or after a failure rather than an ending.' },
        ],
      },
      {
        name: 'TvBarState / TvBarAction / tvBarAction',
        kind: 'sealed interface',
        summary: 'Where the remote is along the top bar, and what a key press does to it.',
        detail: `
<p>Extracted as a plain function so the one thing a reviewer needs to check is not buried in a
modifier, and so the awkward cases can be asserted rather than tried by hand on a
television.</p>
<p>The settings gear is a <em>position along the bar</em> rather than a focusable of its own.
An icon that opts out of the bar's one-focusable model cannot be reached at all: it sits inside
that focusable, so a focus search walks past it into the content below. The gear was
unreachable by remote for the entire life of the app.</p>`,
      },
      {
        name: 'KeyActions / handleKey',
        kind: 'data class',
        summary: "The player's remote vocabulary, in one testable place.",
        detail: `
<p>On a television the key map <em>is</em> the interface. Where a key does nothing — seeking on
a live stream, the channel keys during a film — it is left <strong>unhandled</strong> rather
than swallowed, so it falls through to the system instead of being absorbed by a player that
has nothing to do with it.</p>`,
      },
      {
        name: 'TvTab',
        kind: 'enum',
        summary: 'Search, Live, Movies, Series, Favourites.',
        detail: `
<p>Search is first and is the only one drawn as an icon: a magnifier needs no word beside it,
and the leftmost position is where a remote already rests when the app opens. It is also where
Back comes to rest — Back from any catalogue lands here, and Back again leaves the app, so a
viewer pressing it repeatedly visibly gets closer to leaving rather than cycling.</p>
<p><strong>Sources is deliberately not here.</strong> It lives in Settings: adding a playlist is
something a viewer does once, and every position on the bar is one more press between somebody
and what they came to watch.</p>`,
      },
      {
        name: 'TvSearchScreen',
        kind: 'class',
        summary: 'The search tab, with a resting shape and a working one.',
        detail: `
<p>At rest it is the name and a field in the middle of the panel and nothing else — the whole
screen says "type something", which is the only thing to do there. Asking a question, or
opening Advanced, moves the field to the top and gives the rest of the panel to the answer.</p>
<p>It reuses <code>TvCategoryList</code> whole rather than laying out rows of its own. That is
not only economy: that list is the composable measured by the scroll-stability test, and the
modifier order inside its poster is <a href="/wiki/tv-frontend#shake">the fix for the shake</a>.
A second row implementation here would be a second place for it to come back unmeasured.</p>`,
      },
      {
        name: 'TvProfileScreen / ProfileGate',
        kind: 'class',
        summary: 'The chooser, standing in front of the app until somebody has said who they are.',
        detail: `
<p>Not one of the overlays. Nothing is drawn that would have to read a favourite or a resume
point before the app knows whose they are — which means no screen below has a state for "no
profile" at all.</p>
<p><code>ProfileGate</code> is the phone's equivalent, doing the same job for the same
reason.</p>`,
      },
      {
        name: 'TvCategoryRow / TvRowItem',
        kind: 'data class',
        summary: "A category's posters, each carrying its position in the flat list.",
        detail: `
<p>The index travels with the item rather than being recovered. Finding it with
<code>indexOf</code> meant a linear scan of the whole catalogue on every press — unnoticeable
on a short list, and a visible pause on a large one. Grouping records the index in the same
pass, so it costs nothing to know.</p>`,
      },
      {
        name: 'QuibloTvApplication / TvMainActivity',
        kind: 'class',
        summary: 'Koin startup, and the single landscape-locked activity.',
      },
      {
        name: 'SetupServer / SetupKey',
        kind: 'class',
        summary: 'The page behind the QR code: one page out, one sealed form in, and closed.',
        detail: `
<p>Exists while the code is on the screen and binds to the home network's address alone. The key is in
the part of the link a browser never sends. See
<a href="/wiki/phone-and-screen#form">One page and one form</a>.</p>`,
      },
      {
        name: 'TvReceiver',
        kind: 'class',
        summary: 'Lets phones with Quiblo Remote find this television, and does what they press.',
        detail: `
<p>Only while Quiblo is on the screen, and then once a phone is known or while the page that asks for one
is open. The radio is behind <code>RemoteRadio</code>, which is what makes the rest testable.</p>`,
      },
    ],
  },

  {
    id: 'app-remote',
    module: ':app-remote',
    packageName: 'dev.quiblo.remote',
    layer: 'app',
    summary: 'Quiblo Remote: a phone as the remote and the keyboard of Quiblo elsewhere.',
    detail: `
<p>It has no catalogue, no player and no source, and it depends on no module that does. What it says to a
Quiblo is <code>:core:remote</code>. What is here is the radios and two screens.</p>`,
    types: [
      {
        name: 'RemoteLink',
        kind: 'class',
        summary: 'Finds the Quiblos that are near and is the remote of one of them.',
        detail: `
<p>The last one used is connected to by itself. Any other is only asked its name, for the list, and
nothing more until it is tapped. One connection at a time, and none while the app is not on the
screen.</p>`,
      },
      {
        name: 'QuibloRadio',
        kind: 'interface',
        summary: 'What carries messages to a Quiblo and back. There are two.',
        members: [
          { name: 'look(isLooking)', summary: 'Starts and stops looking. Nothing looks while a call is open.' },
          { name: 'call / send / hangUp', summary: 'One conversation, by the address the radio found.' },
        ],
      },
      {
        name: 'BluetoothQuibloRadio',
        kind: 'class',
        summary: 'Bluetooth Low Energy, for Android TV and Windows.',
        detail: `
<p>What Bluetooth calls a Quiblo changes every few minutes, so nothing may remember one by its address.
The id it says for itself is the only name that lasts.</p>`,
      },
      {
        name: 'HomeQuibloRadio / HomeNetwork',
        kind: 'class',
        summary: 'The network at home, for LG. It asks for a Quiblo by name and calls only an address at home.',
        detail: `
<p><strong>The check is <code>HomeProtocol.isAtHome</code>, and it stays in one place.</strong> It stands
where a permission used to. See <a href="/wiki/phone-and-screen#at-home">why</a>.</p>`,
      },
    ],
  },
];
