# Discover walkthrough

## Choose a starting point

- [Personal reading room](https://jdeiah55.github.io/discover-reading-app/): a new browser starts empty; existing additions are remembered.
- [Sample collection](https://jdeiah55.github.io/discover-reading-app/?demo=1): explore the supplied list without an import. Personal and demonstration collections are separate.

The sample list does not include downloadable book files. Reading and **Ready to read now** require PDF/EPUB files added in the same browser and mode. An attached copy indicates availability, not completion.

## Discovery without preparing files

1. In the sample collection, open **Find a book → Curate my read**. Turn **Ready to read now** off and clear previous filters.
2. Choose Mood **Whimsical**, Atmosphere **Circus**, Genre **Fantasy**, Trope **Magical competition**, and Author **Erin Morgenstern**. Leave other fields unrestricted. Inspect **The Night Circus** and its matching explanation.
3. Try a separate descriptive request and inspect supported versus unresolved conditions. Unknown details do not prove absence; partial alternatives are not complete matches.
4. Explore the Library's list and bookshelf views. Known series groups can show source-listed missing members; viewing them does not add books or files.

## Connected discovery and reading

1. Prefer a separate demonstration browser profile. Back up an existing collection before changing its setup.
2. Use **Add books** to upload your own PDF/EPUB files or import a CSV/TSV/TXT list. Use files you are permitted to demonstrate. Files with useful identities join the same discovery collection; ambiguous identities may need correction.
3. Let metadata processing settle, then inspect a chosen book's actual labels in **Book options**. Sparse embedded metadata does not supply every story attribute. Scanned PDFs do not receive OCR.
4. With **Ready to read now** on, use a request supported by an attached book's labels. For a prepared attached copy of **A Faint Cold Fear**, the reviewed example is `mysterious, physician`; the structured equivalent is Mood **Mysterious** and Character dynamic **Doctor**.
5. Inspect the matching explanation, then open the attached result in the reader.
6. Show an appearance setting, one short highlight, a note marker and its sticky note. PDF Book mode supports one-page edge dragging; EPUB uses reflowable pagination. Enter full screen and tap the reading surface to reveal controls.

## Demonstrate availability explicitly

For a controlled demonstration, import a clearly fictional list-only record with a mood absent from the attached books:

```csv
Title,Author,Moods
Demo List-Only Book,Demonstration Fixture,Cozy
```

Do not attach a file to this entry. When Ready to read now is off, the record and its Cozy label can participate. When the switch is on, this record is excluded from results and does not supply filter choices. Other attached books could still supply Cozy, so verify the prepared collection before claiming that option must disappear. Full-library and ready-only filter drafts are separate; clear or check previous selections when switching scopes.

Removing a file does not mean finishing a book, and excluding a recommendation does not delete its library entry. Do not demonstrate destructive removal on an unbacked-up personal collection.

## Explain AI and data honestly

Codex assisted development and testing. Optional Gemini extraction proposes classifications from source descriptions returned through the metadata workflow, which also uses Google Books and Open Library. The browser screens suggestions; the recommendation matcher uses explicit rules and weighted preferences. Scores are not probabilities of enjoyment.

Uploaded book bytes and reader annotations stay in this browser. Online lookup uses public identity fields and source descriptions, not full uploaded books. Browser storage is not cross-device synchronization. Google Drive synchronization is deferred.

Enrichment can take time or pause at provider limits. Prepare known labels before the demonstration; do not depend on an online batch finishing live. Keep a backup recording of the same workflow, and identify it as a recording if used.


## Presentation collection

Open https://jdeiah55.github.io/discover-reading-app/presentation.html . The link preloads 30 CSV titles in isolated presentation storage. Privately upload all 29 selected PDFs in the browser you will present from. Five CSV titles overlap the PDFs: A Faint Cold Fear, Blood of Hercules, Bratva Prince, Bratva Knight and Final Offer. Those attach to existing entries. The other 24 PDFs add library entries; the remaining 25 CSV titles stay list-only. Expected total: 30 + 29 - 5 = 54 unique library entries, 29 ready to read. The public site contains no PDF files. The separate ordinary demonstration library is unchanged.
