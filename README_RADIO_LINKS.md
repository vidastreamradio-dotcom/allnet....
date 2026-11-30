# Radio Links Directory

A searchable, paginated directory is available at `/radio-links`.

## Implementation
- The main desktop navigation and mobile navigation drawer both include **Radio Links**.
- `app/radio-links/page.tsx` renders the responsive directory, search, and pagination.
- `lib/radio-links.json` contains the 1,000 unique radio listing URLs supplied in `allnet1.txt`.
- Each listing opens the original Allnetsite URL in a new browser tab.

## Data note
The directory uses the supplied `allnet1.txt` file because it contains exactly 1,000 unique URLs, all under `/category/radio`. Other supplied text files contain overlapping records and/or television URLs.
