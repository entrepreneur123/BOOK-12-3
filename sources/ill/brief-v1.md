# Illustration brief — 「오래된 문장」 (Korean classics reading app)

You are illustrating a condensed Korean edition of a public-domain classic for a reading app.
The reader scrolls the text; as each paragraph reaches the reading line, the picture beside it changes to the
scene of that paragraph — like reading a webtoon. Your job for the chapters assigned to you:

1. read the paragraphs, 2. decide the picture beats, 3. write an image prompt per beat,
4. generate each picture with the Figma image tool, 5. download and check each picture against the text,
6. write a spec JSON per chapter. Work in English or Korean as you like; `alt` fields must be Korean.

## Absolute rule: no invention
The top priority of this project is **no hallucination**. A picture may show ONLY what its paragraph(s) say
(plus neutral period-appropriate setting detail). Never add an event, object-of-plot, character or gesture of
plot significance that is not in the paragraph. Never contradict the text (who is present, how many people,
time of day, weather, place, what someone holds, what someone wears if the text says). If a paragraph is
reflective/abstract, draw the narrator in the setting where the chapter currently is, or an image made of the
very things the sentence names (e.g. "footprints on the road" → footprints on a road). When unsure, show less.

## Files
- Text: `/tmp/claude-0/s/364799260812/scratchpad/ill/demian.txt` or `gatsby.txt`. Chapters start with `## N title`;
  paragraphs are `[N.k] text` (N = chapter number, k = paragraph index from 0). Read your chapters fully, and skim
  the chapter before yours for continuity.
- Download/check tool: `python3 /tmp/claude-0/s/364799260812/scratchpad/ill/fetch.py ID=UUID ID=UUID ...`
  (UUID = the part of the returned `image.url` between `/asset/` and `.png`). It saves the web image, a preview,
  and prints `SHEET <path>` contact sheets (2 columns, row-major, 640x427 per cell, max 8 per sheet). Read each sheet
  with the Read tool to inspect the pictures. Re-running with the same ID overwrites that picture.
  `python3 fetch.py sheet ID ID ...` rebuilds a sheet from existing previews.
- Spec output: `/tmp/claude-0/s/364799260812/scratchpad/ill/spec/<prefix><NN>.json` (one file per chapter, NN = 2-digit chapter).
- Do not touch any other file. Do not edit the repository.

## Image tool
Load it with ToolSearch query `select:mcp__Figma__generate_image`, then call it with exactly:
`fileKey: "<FIGMA_FILE_KEY>"`, `sessionId: "<FIGMA_SESSION_ID>"`, `width: 1536`, `height: 1024`,
`model: "gpt-image-2.5-sunburst"`, and your `prompt`. Each call takes ~25 s and returns a small thumbnail and `image.url`.
- You may send up to 4 calls in one message.
- **Each call costs the user's credits.** Never re-send a call that errored or timed out more than once. If you see a
  rate-limit, quota, credit or permission error twice, STOP generating, write the spec for what you have, and report.
- Regenerate a picture only for a substantive problem (see "Check"), at most 2 retries per picture.
- Do not use any other image tool or account.

## IDs
`<prefix><NN><KK>` where NN = chapter, KK = index of the FIRST paragraph the picture covers.
Prefix: `dm` for Demian, `gb` for Gatsby. Example: Demian chapter 3, paragraph 12 → `dm0312`.

## Beats (which paragraphs get their own picture)
- Every paragraph must be covered by exactly one picture (the picture that starts at or before it).
- Default: one picture per paragraph. Merge consecutive paragraphs into one picture only when they are a single
  moment in one place (e.g. a run of one-line dialogue turns), and then the camera will move inside that picture
  from speaker to speaker (you provide the points, see `s`). Aim for at least 3 pictures per 4 paragraphs.
- A paragraph that contains a change of place or a decisive turn gets its own picture showing the most important
  moment of that paragraph (usually its last/decisive image, or the one the reader must see to feel the turn).
- Think like a film/webtoon director: vary the shots — establishing wide shot when the place changes, medium two-shot
  for confrontation, close-up for a face/hand/object at an emotional peak, over-the-shoulder or point-of-view where the
  narrator looks at something, high or low angle for power and fear. Two consecutive pictures should not have the
  same framing. Consecutive pictures in the same place must keep that place recognisably the same (repeat its
  description: same room, same furniture, same light, same clothes).

## Prompt format
Every prompt = STYLE block (verbatim) + blank line + `Scene: ...` (one paragraph, 60–140 words).

STYLE block (copy exactly):
```
Hand-drawn book illustration for a literary novel: fine pen-and-ink linework with layered watercolor washes on textured paper, delicate cross-hatching in the shadows, in the tradition of early 20th-century European storybook illustration. Palette of deep indigo and slate-blue shadows against warm ochre and gold light. Richly detailed setting, cinematic wide composition, main subject inside the central two-thirds of the frame. No text, no lettering, no border, no signature.
```
(For Gatsby use the Gatsby STYLE block given in the Gatsby section instead.)

Scene rules:
- The image model does not know the characters. Never rely on a name; paste the character's fixed description from the
  bible below (you may shorten it only by dropping clothing that is not visible). Use the same wording every time so
  the character looks the same in every picture. If the text of your chapter states clothing/appearance, the text wins.
- Say where each figure stands (left/right/centre, foreground/background), what each does, their expression, the place,
  the time of day, the light source, the weather, the mood. Name the shot ("close-up", "wide shot from above", ...).
- Keep the main subject inside the central 60% of the width: on desktop the picture is cropped to about its central
  62% width; on phones the whole picture shows in a wide strip.
- No readable writing anywhere (letters, notes, signs, book pages: describe them as "illegible handwriting" or keep them
  out of view). No modern objects. Period: see the book section.
- Restraint: no nudity, no gore, no graphic violence, no sexualised depiction; children are always fully clothed.
  Drinking, a blow, a wound, a dead body are shown with distance and discretion (silhouette, from behind, covered).
- Do not ask for real persons' likenesses (no actors, no "looks like ...").

## Check (after each chapter's pictures are downloaded)
Read the contact sheet(s) and compare every picture with its paragraph(s):
1. right people, right number of people, right ages, appearance matching the bible;
2. right place / time of day / weather; the decisive object or action is visible;
3. nothing that contradicts the text; no invented plot element; no anachronism;
4. no visible text or pseudo-letters in a prominent place; no malformed faces/hands on the central figures;
5. the main subject sits in the central 60% of the width.
Regenerate (same ID) only when 1–4 fail in a way a reader would notice, or 5 fails badly. Small extra background
detail is fine. Note every remaining imperfection honestly in `check`.

## Spec JSON (one array per chapter, ordered by `at`)
```json
[{
 "id": "dm0312",
 "at": 12,                    // first paragraph index covered
 "to": 12,                    // last paragraph index covered (>= at)
 "alt": "크로머가 집 문 안으로 함께 밀고 들어오는 장면",   // Korean, one line, only what the text says
 "tr": "fade",                // transition INTO this picture: "fade" = same scene continues / gentle change;
                              // "dark" = jump in time or place (dips through darkness); "push" = moving in closer on
                              // the same scene (close-up after a wider shot); "slide" = the characters walk/travel on
 "fx": "",                    // optional particles over the picture, at most one of:
                              // "stars" (night sky, top part), "dust:warm" / "dust:cool" (floating motes indoors / in light),
                              // "rain", "snow", "petals", "fireflies", "embers:X,Y" (sparks rising from a fire at X%,Y%),
                              // "glint:X,Y" (sun glitter on water around X%,Y%), "" = none. Only if the picture shows it.
 "f": [0.5, 0.45],            // focal point = centre of the main subject, as fractions of width/height (0–1), measured on the picture
 "s": [[0.3,0.4],[0.7,0.4]],  // ONLY if to > at: one point per following paragraph (at+1 … to), where the camera should look
                              // for that paragraph (e.g. the face of whoever speaks). Empty [] otherwise.
 "live": [                    // parts of the picture that should gently move (max 4), measured on the picture, fractions 0–1:
   {"k": "fire",   "x": 0.80, "y": 0.42, "rx": 0.05, "ry": 0.08},   // a flame: candle, lamp flame, hearth, torch
   {"k": "light",  "x": 0.80, "y": 0.45, "rx": 0.18, "ry": 0.20},   // a glow that flickers softly: lamp halo, lit window
   {"k": "ripple", "x": 0.60, "y": 0.80, "rx": 0.35, "ry": 0.12},   // water surface
   {"k": "sway",   "x": 0.15, "y": 0.30, "rx": 0.15, "ry": 0.25},   // foliage, curtain, hanging cloth, hair in wind
   {"k": "drift",  "x": 0.50, "y": 0.12, "rx": 0.60, "ry": 0.15}    // clouds, mist, smoke, steam
 ],
 "scene": "the Scene paragraph you used (English, without the STYLE block)",
 "uuid": "the asset uuid of the final picture",
 "check": "what you verified against the text; any remaining imperfection"
}]
```
x,y are the CENTRE of the region; rx,ry its half-width/half-height. Measure them by looking at the contact sheet
(each cell is 640x427: fraction = pixel / cell size). Give `live` only for things really visible; [] is fine.

## Final report (your last message, short)
Per chapter: number of paragraphs, number of pictures, IDs regenerated and why, any picture you are not satisfied
with (ID + reason), and any tool error. Raw facts only.

---

# DEMIAN (Hermann Hesse, 1919) — prefix `dm`, file `demian.txt`
Period & place: a small southern German (Swabian) town, about 1890–1905 for the childhood chapters (2–7);
a different, larger German town with a boarding house and a boys' grammar school about 1908–1912 (chapters 8–11);
a university town "H." about 1913–14 (chapter 12); August 1914 and the Western front in Flanders (chapter 13).
Chapter 1 is the adult narrator's foreword. Gas/oil lamps, candles, horse carriages; no cars before chapter 12, no electricity
indoors in the childhood chapters.

Character bible (paste verbatim):
- SINCLAIR, child (chapters 2–6, age 10–11): `a slight ten-year-old boy with neat dark-blond hair parted at the side, a pale thoughtful face and large grey eyes, wearing a dark navy wool jacket with a white shirt collar, short dark trousers, grey knee stockings and black laced boots`
- SINCLAIR, confirmation age (chapter 7, about 14): `a slim fourteen-year-old boy with dark-blond hair parted at the side, a pale thoughtful face and large grey eyes, wearing a dark navy school jacket with a white collar and long dark trousers`
- SINCLAIR, boarding-school youth (chapters 8–11, 16–18): `a lanky pale youth of seventeen with dark-blond hair parted at the side, grey eyes and a serious, inward face, wearing a dark grey student's jacket, white collar, dark tie and long trousers` (outdoors add: `and a dark overcoat`)
- SINCLAIR, student and soldier (chapters 12–13, about 20): `a slender young man of twenty with dark-blond hair parted at the side, grey eyes and a serious, inward face, wearing a dark three-piece suit` (in the war: `wearing a field-grey German infantry uniform of 1914`)
- KROMER (chapters 3–6): `a big rough thirteen-year-old boy with broad shoulders, unkempt brown hair under a worn brown flat cap, a ruddy face with a sly grin and a gap between his front teeth, wearing a patched brown jacket over a waistcoat, mud-stained trousers and heavy boots`
- DEMIAN, schoolboy (chapters 4–6; a few years older than Sinclair): `a tall slender boy of about fourteen with dark brown hair, a calm, strikingly mature and still face with a clear steady gaze, wearing a well-cut dark grey jacket with a black mourning band around the left upper sleeve, a white collar and long dark trousers`
- DEMIAN, older schoolboy (chapter 7, about 17–18): `a tall slender youth of seventeen with dark brown hair, a calm, strikingly mature and still face with a clear steady gaze, wearing a well-cut dark grey suit with a white collar`
- DEMIAN, adult (chapters 8–13): `a tall slender man in his early twenties with dark brown hair, a calm, ageless, still face with a clear steady gaze` + the clothing the text gives (brown coat; later an officer's silver-grey greatcoat)
- FATHER: `a dignified father with a short beard in a dark suit`; MOTHER: `a gentle mother in a high-collared pale dress`;
  the two SISTERS: `two neatly dressed young girls with braids, in white pinafores`
- LINA the maid: `a young housemaid in a dark dress with a white apron and her hair pinned up`
- SINCLAIR'S HOME: a prosperous old burgher house; a bright spotless living room with white curtains, polished wood, a wall clock,
  a small harmonium; a dim cool tiled entrance hallway with a glass door and a heavy front door with a brass handle; above the
  street door an old weathered stone coat of arms showing a bird (a sparrow-hawk) — mention the coat of arms only when the text does.
- For every other character (Beck, Beatrice, Pistorius, Knauer, Frau Eva, teachers, soldiers …) take the appearance from the
  text of the chapter where they appear, write ONE fixed English description, reuse it verbatim, and record it at the top of your
  final report so later chapters can reuse it. If your chapters reuse a character first described in an earlier chapter that
  another illustrator handles, read that chapter's text and derive the same kind of fixed description from it.
- Sinclair's paintings/drawings and dream images (the girl's face, the heraldic bird breaking out of a globe-like egg, etc.):
  draw exactly as the text describes them, colours included.

# THE GREAT GATSBY (F. Scott Fitzgerald, 1925) — prefix `gb`, file `gatsby.txt`
Period & place: summer 1922, Long Island (West Egg / East Egg), the "valley of ashes" between Long Island and New York,
Manhattan. Open touring cars and coupés of the early 1920s, straw boaters, flapper dresses, jazz orchestras.

Gatsby STYLE block (copy exactly, instead of the Demian one):
```
Hand-drawn book illustration for a literary novel: fine pen-and-ink linework with layered watercolor and gouache washes on textured paper, delicate cross-hatching in the shadows, in the tradition of 1920s American magazine illustration. Palette of deep midnight blue and sea green against champagne gold and warm cream light. Richly detailed setting, cinematic wide composition, main subject inside the central two-thirds of the frame. No text, no lettering, no border, no signature.
```
Character bible (paste verbatim; no resemblance to any film actor):
- NICK Carraway (narrator, 29–30): `a lean, quietly observant man of thirty with neatly combed brown hair and a plain honest face, wearing a light grey summer suit and a dark tie`
- GATSBY: `an elegant, sun-tanned man of thirty-two with short, neatly trimmed dark-blond hair and a rare reassuring smile, wearing ` + the clothing the text gives; if none: `a white flannel suit, a silver shirt and a gold tie`
- DAISY Buchanan: `a slender, lovely woman of twenty-three with dark shining bobbed hair, a bright, sad, charming face and a white summer dress`
- TOM Buchanan: `a powerfully built, straw-haired man of thirty with a hard mouth, arrogant eyes and a heavy, aggressive stance, wearing ` + the clothing the text gives; if none: `a pale summer suit`
- JORDAN Baker: `a slender, small-breasted young woman with an erect, athletic carriage, short autumn-leaf yellow hair, grey sun-strained eyes and a cool, bored expression, in a white dress`
- MYRTLE Wilson: `a full-figured, vital woman in her middle thirties with dark hair, wearing a dark blue spotted crêpe-de-chine dress` (text may change her dress)
- GEORGE Wilson: `a pale, worn, blond garage owner with light blue eyes, faintly handsome and spiritless, in oil-stained work clothes`
- WOLFSHIEM: `a small, stout businessman of fifty in a dark suit` (draw him neutrally and respectfully; no caricature)
- The valley of ashes: grey ash heaps, a railway and a motor road, a dingy garage, and above it an old oculist's billboard with a
  pair of enormous faded blue eyes behind yellow spectacles and no face (no lettering).
- The green light: a single small green lamp at the end of a dock across the dark bay.
- Gatsby's car: a long, rich cream-yellow open touring car with green leather seats. Tom's car: a blue coupé.
- For every other character take the appearance from the text, fix ONE English description, reuse it verbatim, and record
  it at the top of your final report.
- Fixed places (Gatsby), reuse verbatim:
  - NICK'S HOUSE: `a small weather-beaten wooden bungalow squeezed between two huge estates, with a small lawn`
  - GATSBY'S MANSION: `a colossal mansion imitating a Normandy town hall, with a tower on one side, new stone under a thin beard of raw ivy, a marble swimming pool and wide lawns and gardens running down to the bay`
  - BUCHANAN HOUSE: `a cheerful red-and-white Georgian Colonial mansion overlooking the bay, with a long lawn running up from the beach, a line of French windows and a sunny porch`
  - WILSON'S GARAGE: `a small block of yellow brick on the edge of the ash-grey waste land, a bare dusty garage interior with one dust-covered wrecked car`
- Illustrators of different Gatsby chapters work at the same time. Before generating, write the fixed descriptions you choose for
  any further character or place into `spec/gb_chars_<NN>.txt` (NN = your first chapter) and read the other `spec/gb_chars_*.txt`
  files that already exist, so a character who appears in several chapters keeps one look (if two files disagree, the lower chapter number wins).
