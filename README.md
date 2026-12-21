# Discover — Your Personal Reading Room

Discover brings book discovery, a personal bookshelf, and PDF/EPUB reading into one browser app. Add a book list or your own reading files, choose a story through descriptive requests or filters, and keep your reading place and notes.

**Use Discover directly in your browser, without installation or a Discover account.**

## Open the website

| Mode | Link | What opens |
|---|---|---|
| **Personal mode** | [Start your own library](https://jdeiah55.github.io/discover-reading-app/?v=reading-room-20261207) | An empty personal space on first use; your additions are remembered afterward. |
| **Demonstration mode** | [Explore the sample collection](https://jdeiah55.github.io/discover-reading-app/?demo=1&v=reading-app-20261206) | A separate collection of 116 entries representing 115 distinct stories. Suitable for assessment without preparing an import. |

Personal and demonstration modes have separate libraries, preferences, feedback, saved books and enrichment progress. Switching modes does not replace the other collection. These spaces are local to each browser; they are not accounts synchronized between devices.

## Presentation demo

[Open the presentation collection](https://jdeiah55.github.io/discover-reading-app/presentation.html?v=final-public-domain-v2). It provides 30 CSV records and 29 public-domain English reading editions with five overlaps: 54 unique library entries, including 29 ready-to-read copies. No uploads are needed. The full source text, attribution and original Gutenberg license are retained in each PDF. See [sources and rights](docs/presentation-books/SOURCES-AND-RIGHTS.json). Sample mood/genre labels are reviewed editorial interpretations of the cited texts, not a benchmark of automatic extraction. Unestablished labels remain unknown. PDFs download only when opened. Personal-mode uploads and each visitor's notes stay local. This replacement uses a new presentation storage scope; prior browser data is not erased.

## Your reading space

- **Home** features one ongoing book: the last one opened in the reader. Other ongoing reads sit in a collapsed dropdown. **Resume** and **Book options** are available directly on the featured card and the other reading cards. Reading order uses a separate last-opened time, so later cover or metadata edits do not change the current book. Older records use their saved activity order until opened again. Home also keeps a direct selection of personalized book covers, saved books, and recent additions together. Its atmosphere follows the current reading book, using available mood/genre labels or the atmosphere and motif chosen in Book options. When story labels are unavailable, the extracted cover colour supplies a subtle fallback palette. These decorative associations do not claim that the book’s full text has been analyzed.
- **Find a book** includes **Ready to read now**, which restricts descriptive results, structured results, qualified partial alternatives, reading paths and Fate to library books with a linked PDF/EPUB stored in this browser or available from the shared presentation collection. Curate my read’s option lists also use only attached books while this is on, including authors and story structures. Full-library and ready-only filter drafts are kept separately during the visit. Missing metadata is identified rather than filled with unsupported choices. The choice is remembered separately for personal and demo mode; file additions/removals refresh availability without deleting list entries. Existing exclusions and evidence requirements still apply. Turn it off to search your full collection. It also contains descriptive requests, structured filters, explained recommendations, Fate, saved moods, and illustrated thematic reading paths. Eight standard reading paths remain visible: general discovery, academia, softer moods, dark humour, why-choose, horror, shorter reads and longer reads. Each uses the same illustrated-left, text-right banner format with its own artwork, and has an explicit empty state when no eligible supported books are available. Additional personalized paths appear under **More reading paths**. The Hopeful example runs a recognized mood search; **A shorter read** applies a supported length limit of 350 pages. Missing length information does not satisfy that limit.
- **Library** offers a visual bookshelf and list view. The list groups known series into expandable rows, with numbered members in order. Groups are formed before pagination, and searching also recognizes series names. The heading uses the first book’s cover when that title is in the collection; otherwise it shows the first available title and says so. Different authors’ similarly named series are kept separate. Where a reviewed series roster is available, the dropdown also shows source-listed books missing from the collection. Entries distinguish ready-to-read files, list entries without an attached copy, and books not yet in the library. Add a missing title explicitly with **Add to my list**; viewing a roster never inserts books or files. A roster may omit later releases or companion works, and unknown series are not filled with guessed titles. Filter reading status separately from **Ready to read**, which means a PDF or EPUB is available in this browser.
- **Notes** gathers highlights, bookmarks, and reading notes in a cover-based notebook. Search passage text, personal notes, titles or authors; filter by type or reading file. Different file copies retain separate annotations. Passage links open the original PDF page or EPUB location, with a return link to Notes.
- **Settings** organizes reading preferences, automatic enrichment, backups and connected services into four cards. **Needs attention** brings together missing reading-file identities and recorded unresolved source conflicts; review or correct these without treating every unknown genre or trope as an error. Advanced import and processing controls remain available under **Advanced library tools**. Full reading-room ZIP backups preserve reading files and notes alongside the library; smaller JSON exports remain under **Other export options**.

The bookshelf offers four structures: a compartment cabinet, continuous traditional shelves, offset compartments, and a leaning ladder bookcase. Walnut, ivory, forest, oak, mahogany and charcoal finishes are independent of the structure. Traditional shelves run continuously across the bookcase. Choose three to six tiers (five by default), compact/comfortable/airy spacing, and wood/emerald/linen/midnight backing. Ceiling lamps, strip lighting, fairy lights or no lighting are available with tone and brightness controls. Extra books reflow into additional bounded bookcases instead of an endlessly growing frame or scrolling inside a shelf. Mouse or touch dragging places books and ornaments on shelf surfaces; arrow keys provide a placement alternative. The bookshelf supports series/title/author/colour/recent sorting; cover-facing, spine-facing and horizontal books; and plants, vases, bookends, hourglasses, a rose under glass, a gothic mirror, a candlestick and a mantel clock. These are original themed illustrations, not automatic motif extraction from uploaded books. Books and decorations can be dragged after sorting. Book-position controls provide an alternative for touch and keyboard use. A sort is applied when selected or reapplied; subsequent manual arrangements are preserved. File-backed spines use a locally sampled cover colour; generated spines do not represent the printed book's actual spine. Large collections use pages of up to 36 books rather than rendering every book at once.

Reading status is independent of file ownership and recommendation exclusions. An upload starts as **To read**; opening a book starts/resumes **Reading** unless you previously marked it finished or did not finish. Finished books and books marked **Did not finish** stay out of Home’s Continue reading section; changing the status back to Reading restores the resume card. Reaching the last page does not automatically mark a book finished. Adding an ebook never deletes a TBR entry.

Each app section has a distinct, restrained atmosphere within Discover’s emerald-and-gold design. Find responds visually to recognized mood wording or filter selections; this decorative response does not apply a search or add evidence to any book. Placement confirmations clear automatically.

## The Reading Room

[Open the PDF and EPUB reader](https://jdeiah55.github.io/discover-reading-app/reader.html?v=reading-room-20261207)

Import multiple PDF and EPUB files together using the file chooser or drag-and-drop. Startup, storage and per-file import failures are displayed instead of leaving an inactive upload area. Imports show progress, detect duplicate file contents, and continue past unsupported files.

Choose **Add books → Upload PDF or EPUB books**. Files with embedded title and author information automatically join the same collection as list imports and enter the existing enrichment workflow. Explicit EPUB Calibre series fields and EPUB 3 series-collection metadata, and PDF custom series fields, subjects and keywords are read locally into that same collection. Existing uploads are checked automatically for these details. For PDFs, the first twelve pages are also read locally for explicit labelled classifications, clearly numbered series declarations and checksum-valid ISBNs, including wrapped identifiers and explicit classifications in author warnings or notes. Ordinary narrative mentions are not treated as classification evidence. EPUB package ISBN identifiers are also retained, including when they are the file’s only useful metadata. Recognized advertisement/other-books pages are skipped, and narrative mentions are not treated as genre or trope evidence. Scanned pages without selectable text do not receive OCR. Book options reports the number of explicit labels and opening pages checked. Recognized explicit labels feed structured discovery and reading paths; metadata is marked **file-declared**, not independently verified. Reader corrections take precedence, and conflicting declarations remain visible for review. When no cited edition length is available, a single consistent attached-PDF page count can be used for page limits and is identified as including covers/front matter. EPUB chapter counts are never treated as page counts. A duet or trilogy requires an explicit declaration or reviewed source; the number of files owned never establishes the length of a series. Many PDFs contain only title/author information, so missing story details still depend on online sources or reader classifications. No book passages are sent to AI. Only public identity fields, including an extracted ISBN when present, enter the online lookup. A newly found ISBN allows one fresh automatic check when automatic enrichment is enabled. **Book options → Recheck online details** starts a targeted lookup; catalogue no-match/no-description outcomes remain visible in Settings → Manage enrichment. Attached-book batches permit live Open Library lookup rather than restricting that provider to previously cached records; existing quotas still apply. Exact normalized title-and-author matches reuse an entry; different editions can attach to the same library identity without replacing their separate reading files or notes. Missing author information remains visible for review rather than guessing. Exact title-and-author matches can receive series membership from reviewed rosters even when the imported record initially lacks a series. Bratva Prince and Bratva Knight have author-sourced series order and broad genre labels. Breaking Rosalind has catalog-supported Morally Black position 3 and explicit retailer-supported dark-romance classification; this does not establish every trope, mood or edition page count. Exact reviewed collection records distinguish an omnibus from an individual installment: Blackwood Institute’s complete-trilogy edition covers books 1–3 without inheriting an included novel’s ISBN or replacing the measured PDF length. Work-specific author aliases support verified pen names and inverted catalogue names while preserving stored file identities. These reviews supplement extraction and retain citations; unrecorded story details remain unknown. Use **Reapply sort** to regroup an existing manual shelf arrangement after metadata changes. Use **Review book details** only when identity needs correcting. From book details, **Attach a PDF or EPUB** adds a copy directly. Book details and recommendation cards retain Read/Continue links and attached cover images.

**Book options → Remove…** lets you choose the library entry, selected attached copies, or both. Entry-only removal retains all files and annotations and supports Undo in Manage library. Deleting a selected copy removes that copy’s saved cover, reading position and annotations from this browser; it does not alter an original file outside Discover. File deletion has no Undo, so keep a full backup if needed. Cancelling changes nothing. Files are not silently re-added to Discover after removal. Settings → **Download full backup** creates one ZIP containing the library, taste/preferences, saved moods, feedback, shelf arrangements/statuses, original PDF/EPUB files, covers, reading positions and annotations. Appearance, Ready to read now and automatic-enrichment preferences are included. Service credentials, Google tokens and active server processing jobs are excluded. Keep this archive private: it contains your books and notes. Backups support up to 512 MB of files/covers plus 20 MB of metadata, with 50 MB per book and up to 2,000 files; large-archive memory use depends on the browser.

**Restore full backup** validates file and cover hashes, then shows a preview before confirmation. Restore into the same personal/demo mode. It replaces that mode's library, preferences and shelf arrangement while retaining reading files absent from the archive. Exact duplicate files keep current identity, cover, progress and annotations; missing annotation IDs are merged, with current notes winning conflicts. New copies recover saved progress and notes. Saved library links are retained, including intentionally removed membership. Active enrichment jobs are not resumed from the archive. Close other Discover tabs before restoring, and keep a backup of the current collection if you want both library snapshots. Storage-write failures abort file writes and attempt to restore previous local settings; crash/power-loss recovery is not verified.

**Other export options** retains the smaller library-only JSON backup and individual original-file/note exports. Library-only JSON does not contain reading bytes or annotations. Earlier JSON backups remain readable through that option.

EPUB covers are extracted from their designated embedded cover image. PDF jackets initially show a rendered first-page preview. Use **Change cover** to select another PDF page, upload a JPEG/PNG/WebP image, restore an embedded cover, or keep the designed Discover jacket. Existing reader entries receive missing covers in the background, while manual choices are retained. Cover thumbnails stay in browser storage with the imported file. An embedded cover or page preview is not independent verification of an edition's artwork.

At the last PDF page or the actual end of an EPUB, a dismissible offer lets you **Mark as finished** or **Keep reading**. Reaching the end alone does not change reading status. Finished books remain available to read, and their files, annotations and positions are retained.

The focused reading view provides direct Light, Sepia and Dark buttons, a separate reading-notes panel, and an **Aa** menu for size, bookmarks, file downloads and note export. Reading-mode buttons retain the format-specific options. EPUBs use reflowable pagination rather than the PDF curl effect. Both formats support bookmarks, passage highlights, notes, editable title/author information, and saved reading positions. Highlights have five colour choices. PDF selection previews and saved highlights use text-fragment geometry rather than whole browser element boxes. A saved quotation can re-anchor an older mark when it matches uniquely on that page; repeated or missing passages retain their stored position instead of guessing. Notes use a separate clickable margin symbol and open as sticky paper with the selected colour and the book’s decorative atmosphere; adding a note does not also highlight the passage. Change existing note and highlight colours from the reading-notes panel. Sticky notes show the saved thought without a paper-colour control. Passage notes use an icon beside the saved selection; page-level notes without a selected passage use a page marker. Older notes remain readable, and full backups retain saved colours. PDFs support scrolling and a single-page Book mode with higher-resolution rendering and interactive page-edge curls: hold and drag either page edge with a mouse or touch, then release to complete or return the page. The turning reverse side shows faint mirrored page content with paper shading; dark mode retains a visible page edge and fold. The page body stays available for text selection and annotations. Full screen fills the reading viewport and hides the header and navigation. Tap the reading surface to show or hide controls; keyboard Tab also reveals them. PDF page proportions are preserved. Browser full screen is used where supported, with a focus-layout fallback. Dark reading uses a black surface; PDF dark mode inverts page colours, which also affects artwork. EPUBs support scrolling within sections and reflowable paginated reading with adjustable text size. EPUB position is saved using a content location rather than a fixed page number. Notes can be exported and restored for the exact same file, and original files can be downloaded unchanged.

Book bytes and reading annotations stay locally in IndexedDB, independently of the recommendation library. They are not sent to the metadata service or committed to this repository. Attached files open from recommendation and library cards. File contents are not analyzed with AI; embedded metadata is read locally. Personal and demo reading shelves are separate.

Each book is limited to 50 MB. Browser storage capacity varies; keep originals and export notes. Scanned PDFs may have no selectable text. Password-protected PDFs and recognized DRM-protected EPUBs are unsupported. EPUB scripts and popups are disabled, and rendered chapter content is restricted to local resources. PDF dark appearance is a visual filter that can affect illustrations. Notes are stored separately rather than embedded in original files. EPUB pagination currently uses reflow rather than the PDF curl effect.

PDF rendering uses the compatibility build of [Mozilla PDF.js](https://mozilla.github.io/pdf.js/) 6.5.438 (Apache-2.0), with [StPageFlip](https://github.com/Nodlik/StPageFlip) 2.0.7 (MIT) for PDF turns. EPUB rendering uses [EPUB.js](https://github.com/futurepress/epub.js) 0.3.93 and JSZip 3.10.2. Vendored licenses are included under `docs/vendor/`. Synthetic PDF/EPUB checks cover imports, reading tools, persistence and visible startup failures; this remains a prototype requiring wider real-book and browser testing.

## Google Drive import

Settings includes selected-file import through Google Picker with the `drive.file` scope. The website owner must register a Google Cloud project, enable the Google Picker and Drive APIs, configure an OAuth web client for the deployed origin, and provide that client's public ID, Cloud project number, and a referrer-restricted Picker API key. Enter these public identifiers under Settings; do not enter client secrets. Use the same Cloud project for the identifiers. If the OAuth app is in testing, the intended Google accounts must be allowed as test users.

Google sign-in tokens stay in memory and are not saved in browser storage or the repository. The selected files are downloaded into the same local import pipeline; Drive originals are unchanged. This is selected-file import, not background folder synchronization or cross-device storage. Without a configured Google app, the interface reports that Drive is not connected. The SDK/download path has controlled mock checks; real-account authorization has not been verified for this deployment.

Google setup reference: [Integrate Google Picker into web apps](https://developers.google.com/workspace/drive/picker/guides/web-picker).

## How to use Discover

1. **Choose your starting point.** Open personal mode to bring your own collection, or demonstration mode to explore the supplied sample.
2. **Add books.** Use **Add books** for PDF/EPUB files, a CSV/TSV/TXT list, or an individual title and author. **Add another book list** merges additions without replacing existing entries. Replacing the entire collection is a separate confirmed action.
3. **Let details enrich automatically.** Enrichment starts after an import or addition. Books added during an active run join its queue. You can use the available library information while processing continues.
4. **Express what you want.** Use **Describe the feeling** for a recognized descriptive request, or **Curate my read** for explicit filter selections. Supported wording includes character-role equivalents and selected mood, trope and structure synonyms, such as heroine/woman/lady, hopeful/optimistic, secret/hidden identity, and duet/duology. Interpretation remains bounded; unrecognized details are not silently discarded, and synonyms do not add evidence to a book. Available filter choices reflect the current library's information.
5. **Inspect the suggestions.** Open a book's matching details to distinguish supported conditions from unresolved information. When no complete match is established, qualified partial alternatives may appear.
6. **Refine and preserve your experience.** Save titles, tune your taste, correct book details, give feedback or exclude a title from recommendations. Use a full reading-room backup to preserve the collection, preferences, shelf arrangement, original files, reading positions and annotations together. Smaller library-only and individual-file exports remain available.

For an assessment-ready sequence and example filters, see [DEMO-GUIDE.md](DEMO-GUIDE.md).

## Supported book-list files

| Format | Structure |
|---|---|
| CSV | `Title` and `Author` columns, including standard Goodreads exports. Optional classification columns can contain semicolon-separated labels. |
| TSV | Tab-separated columns, including optional classification columns; a two-column title/author list can also be imported without a header. |
| TXT | One book per line using `Title — Author`, `Title | Author` or `Title by Author`. A tab between title and author is also accepted. |

Example text file:

```text
The Night Circus — Erin Morgenstern
Pride and Prejudice — Jane Austen
```

Imports are limited to 10 MB and 10,000 rows. Unsupported formats and ambiguous text lines receive an error rather than a guessed identity. Duplicate entries keep their existing notes. These are book-list imports, not PDF/EPUB uploads or a full-text reading feature.

## Automatic metadata enrichment

Automatic enrichment is enabled by default and can be disabled with **Enrich new books automatically** in Settings. **Manage enrichment** opens the detailed processing controls. **Pause**, **Resume** and assignment undo remain available. A paused queue is not silently resumed merely because another title is added.

The connected service looks up public book identities through Google Books and Open Library. With AI extraction enabled, Gemini proposes labels linked to returned passages. The browser screens these suggestions before assigning supported details, preserves reader corrections, and refreshes filters and active results as working records change. Existing bundled records can also supply information immediately.

**A completed lookup does not mean every field is verified or that new labels must be added.** Suggestions can duplicate existing information, fail identity checks or lack sufficient support. Some details remain unresolved; mood and atmosphere can involve interpretation.

Processing runs in small batches while the website is open. Free-host wake-up delays, service contention and provider limits can pause a run. Applied details and remaining progress are saved in the browser, but temporary server jobs can be lost on restart; explicit Resume may be required and unfinished lookups can repeat. This is not unlimited or unattended background research. Ordinary recommendations continue to work with available records when enrichment is unavailable.

## Purpose and intended users

Discover supports readers who have accumulated a personal collection but need help selecting their next book. It connects current preferences with recorded book attributes and exposes why a recommendation appeared. It is an Introduction to Artificial Intelligence AA midterm prototype developed with AI assistance.

## Try the project

For a quick evaluation, use demonstration mode from the table above. The sample collection is not a completely verified dataset. No visitor API setup is needed for the deployed project; self-hosting the enrichment service requires private server configuration described in [RENDER-SETUP.md](RENDER-SETUP.md).

## Features and method

- Import CSV, TSV or plain-text book lists, merge additional books, add a title and remove entries. TXT uses one `Title — Author`, `Title | Author` or `Title by Author` per line; TSV supports Title/Author columns and optional labels.
- Describe a reading intention or choose structured genres, moods, atmospheres, tropes, character dynamics, authors, relationships, structure and length.
- Inspect complete matches or qualified partial alternatives, separating supported conditions from unresolved information.
- Tune preferences, save books and give feedback. Feedback changes taste influence, corrections change book information, and title exclusion changes recommendation eligibility without deleting the book.
- Explore the collection, view available series information, draw a random eligible book and export/restore browser-data backups.
- Enrich imported/new books automatically through source lookup and screened AI suggestions. Pause, resume, opt out or undo assignments in library settings. Books added during a run join its queue; existing notes and corrections are preserved.

The browser combines imported identities, bundled source information, reader contributions and optional enrichment. Explicit rules determine eligibility, matching and ranking; a live model does not select the recommendations. Complete matches take priority. Qualified partial alternatives preserve hard restrictions. Personalization influences ordering without supplying missing book facts or overriding eligibility.

Codex assisted implementation, investigation, testing and visual production. Human direction determined scope, acceptance and revisions. Optional Gemini extraction is a separate runtime use of AI. Mood and atmosphere can involve interpretation; missing labels do not prove absence. Scores are not probabilities of enjoyment.

## Repository structure

| Location | Purpose |
|---|---|
| `docs/` | Published website source and assets |
| `service/` | Optional hosted Python enrichment backend |
| `tests/` | Focused matching and metadata checks |
| `render.yaml` | Free Render service settings |
| `RENDER-SETUP.md` | Private configuration and operating limits |
| `connection-check.json` | Bounded live-connection check results |

GitHub Pages serves the website and browser interactions. Render runs the separate metadata API at https://discover-metadata.onrender.com. Provider keys are private server settings, not website files. See [RENDER-SETUP.md](RENDER-SETUP.md) for configuration and operating limits.

## Run locally

With Python 3 installed, run from this repository's root:

```sh
python -m http.server 8765 --directory docs
```

Open http://localhost:8765/. Core discovery needs no keys or build step. The hosted backend accepts browser requests from the deployed GitHub origin, so local enrichment requires a separately configured backend. Storage is separate per address; use a complete backup to move collections. The website can be run directly from `docs/` without a packaging step.

## Reproduce focused checks

With a current Node.js installation, run from the repository root:

```sh
node --test tests/story-interpreter.test.js tests/library-metadata.test.js tests/library-import.test.js
```

For the gateway, with Python 3:

```sh
cd service
python -m unittest test_gateway -v
```

On 1 November 2026, these JavaScript files passed 30 tests and the gateway passed five tests. On 2 November, the JavaScript checks passed 36 tests, including equivalent wording, negation, role direction, unknown details and author-name preservation. Isolated browser checks with fake provider responses also covered automatic import/addition, active-queue additions, duplicate avoidance, opt-out persistence and fresh/demo entry. They require no API keys. Separate live checks are recorded in `connection-check.json`. These checks do not establish overall metadata accuracy or reader satisfaction.

## Privacy, attribution and limits

Library data and preferences stay in each visitor's browser. No keys, private CSV exports, credential stores, notes or browser backups are committed. With automatic enrichment enabled, public title/author/ISBN and source descriptions can be sent to providers after imports and additions. Private reader notes and preference profiles are not sent for this extraction. Keys belong in private Render environment variables, never browser code or GitHub.

The site is publicly accessible. Search indexing is discouraged but that is not access control. Anonymous enrichment shares limited quota. Free hosting can sleep; transient server jobs, cache and gateway counters can reset on restart. Applied browser data is retained, but an interrupted queue may require explicit Resume and in-flight work can repeat. Provider-side free-only configuration is required; gateway throttling is not a billing guarantee. Core discovery does not require an awake backend.

Book records retain source references. Visual jackets are AI-generated concept artwork, not official publisher covers. No user book PDFs are included. The optional reader engine and its licenses are under `docs/vendor/`. The midterm report and presentation are submitted separately.

## Next steps

Priorities are stronger source coverage, reader evaluation of explanations, comparative matching tests and durable server processing. Interpretation remains bounded and no reader satisfaction study has been conducted. The system supports a selection; the reader makes the decision.


## Deployment separation

This repository publishes the current reading app. The Introduction to AI midterm is preserved separately at [its original website](https://jdeiah55.github.io/discover-reading-room/). Run `prepare.py` here to prepare current app releases. Both sites use the existing metadata service; uploaded reading files remain in browser storage.


## Library metadata and ready-to-read discovery

CSV imports accept Title and Author, optional ISBN/ISBN13, Pages, Series and Series Position, and classification columns. Quoted CSV values can contain comma-, semicolon- or pipe-separated labels. Reimporting a duplicate fills missing details while preserving existing classifications and book IDs. List-supplied page counts and series declarations are identified separately from independently supported records. Conflicting series declarations are retained for review.

PDF imports inspect document information, XMP metadata and bounded opening-page declarations. EPUB imports inspect package subjects, identifiers and explicit series metadata. Files without usable metadata can still be read; unknown story details remain unknown. Online catalogue results require matching book identity before supported classifications are applied. ISBNs improve lookup but do not guarantee catalogue coverage.

With **Ready to read now** enabled, both Describe the feeling and Curate my read use books linked to uploaded PDF/EPUB files. Filter choices, author suggestions, taste ingredients, reading paths, partial matches and Fate follow that availability scope. Disabling the option restores the complete imported library. Background metadata updates preserve the active search.

The isolated [discovery audit](qa/discovery-audit.json) records automated checks and their limits. Metadata coverage is distinct from extraction correctness; a file or list may contain no evidence for moods, tropes or relationships.


Filter details use supported book classifications across import formats. Explicit classification phrases can supply related search impressions (for example, Dark romance supplies a Dark mood), with interpretation provenance and reader corrections preserved. Matching catalogue descriptions are also checked for literal role, setting, trope and relationship statements even when the AI returns no suggestions. Negated claims, comparison copy and unmatched identities are excluded. Missing roles or relationship configurations are not guessed from a genre.


## Evidence and reading requests

Work-specific source reviews supply classifications and selected premise connections for the reviewed books. Mood impressions remain separate from plot facts. Phrase equivalents cover medical roles, academy and psychiatric settings, relationship wording and role plurals. Specific meanings remain distinct: broad humour does not establish sarcasm, and an assassin is not automatically a serial killer.

A book-specific source statement excluding a classification can support that exclusion in either search route. Missing tags still do not prove absence, and reader corrections take precedence. The [reading discovery review](qa/reading-discovery-review.json) records controlled test coverage and limits; the public test fixture contains book identities and expected requests, not uploaded books or private passages.


Passage notes retain their selected quotation, page or EPUB location while the editor is open, including across rotation and viewport changes. Page notes remain separate, and cancellation discards the unsaved draft. The [mobile reader checks](qa/mobile-reader-review.json) distinguish browser verification from physical Android testing.


Background cover processing preserves shelf settings and reading statuses saved while the refresh is waiting. The [app-flow review](qa/app-flow-review.json) records the isolated backup, removal, grouping, shelf and completion checks, along with the remaining physical-device verification limits.

Touch annotation controls leave room for Android Chrome's contextual-search strip. The [tablet reader checks](qa/android-tablet-review.json) record actual-device selection, colour, notes, page gestures and fullscreen checks, with remaining manual-testing limits.

## Choosing your next book

Home offers **What would you like next?** beneath the current reading book. **Keep this feeling** offers recorded moods shared with other eligible books. **Something gentler** offers available labels such as Cozy or Hopeful, and **Try another genre** offers genres outside the current book's recorded genres. Choose a label to see up to three complete matches. The current work stays out of its own follow-up suggestions. Missing current-book moods prompt an explicit choice, and mood labels do not establish content intensity. These choices respect the existing **Ready to read now** setting and recommendation exclusions, and opening a suggestion explains the mood or genre you chose.

Use **Compare** on discovery book cards to select up to three eligible titles, then choose **Compare books**. The comparison shows their fit for the applied craving, recorded story labels, page counts and file availability. Unknown details remain unconfirmed. Changing availability, exclusions or library membership removes ineligible selections. Comparison selections last for the current page visit and do not change reading status, classifications, notes or saved books. On a phone, swipe the comparison table sideways to see the other titles.
