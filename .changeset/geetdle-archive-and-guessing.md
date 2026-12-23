---
type: fix
summary: Keep the Geetdle archive current and stop wasted guesses
---

The Geetdle archive and daily board were prerendered at deploy time, so the
archive stopped listing new puzzles and marked an old one as "Today". Both now
render per request.

Typing a song's exact title now puts that song first, so pressing Enter no
longer submits a different song from a film of the same name. Repeating a song
no longer uses up a guess, and a search with no results says so. The example
row now shows the real details for "Tum Hi Ho".
