# Bersenang-senang: three books just for fun (A, B1, B2)

Status: built 2026-12-21 as site/cerita/gajah-petak-umpet.html, topi-ungu-nenek.html and hujan-kerupuk.html. Waiting for Satrio's visual review.

## Why this strand

Satrio (2026-12-21): "can a story be, for the next one, just for the fun of it?" and "I guess enjoying yourself is a value too".
So these books have no lesson to carry. What they do carry: joy in reading, guessing what comes next, repetition the child can shout along with, and silly pictures that reward looking closely.
The craft rules still apply: no fear or punishment, nobody is mocked, adults laugh instead of scolding (Nenek in *Topi Ungu Nenek*, the giant's blush in *Hujan Kerupuk*).
The back-page questions are for play and imagination, not for checking a moral.

## Gajah Main Petak Umpet (A, 17 pages)

Talking animals in a meadow. A big elephant plays hide-and-seek with Kodok, Tikus and Semut and hides very badly: behind a thin lamp post, a sunflower, in a bucket, as a tree that sneezes, in a pond with his trunk sticking up, in a hat and fake moustache.
Then he has to seek and can't find the ant, which has been sitting on the tip of his trunk since he started counting (visible from p.12, so sharp-eyed children spot it first).
Refrain: *Ketahuan!* Tap Gajah on every hiding page; tap to count along on the counting pages; on p.15 the reader helps find Semut.
Rules: max 5 words per sentence, max 3 sentences per page (checked with a script). About 62 different words, above the 5 to 20 in the rule, as with the other A books.

### Art (paper-theatre redraw, 2026-12-22)

Same kit and cast rules as the other redrawn books (`tools/paper-theatre/`, pages in `gajah-petak-umpet.js`).

- **The cast:** `gajah()` is one connected figure, side-on: one body with four column legs tucked in, a head over the body, the big ear laid over the join, and the trunk as one tube out of the face (down, up, curl, sneeze). Kodok is the tree frog `katak()` from *Ke Mana Bulan Pergi?* (it now also covers its eyes, points and laughs); `tikus()` and `semut()` are new. The ant can ride the trunk tip.
- **The meadow** is the same on every page: sun, paper clouds, two layers of hills, two trees, flowers. Props: a thin lamp post, a big sunflower, a bucket, a pond, a mouse hole, a rock, a leaf. Evening sky on p.17-18.
- **Changed from the first version:** on p.12 Gajah counts with his face to a tree (the trunk over the eyes did not read in side view); on p.7 he stands in the bucket. ALT text updated for p.7, 8 and 12.
- The site uses baked WebP pictures (`site/gambar/gajah-petak-umpet/`, about 0.9 MB, loaded page by page). Print from a vector build.

## Topi Ungu Nenek (B1, 15 pages)

Nenek goes to the market and leaves her big purple hat. Dodi drops things in and something sillier comes out: apple → duck, spoon → walking red boots, ball → goat that chews the tablecloth, socks → octopus wearing socks on all eight legs, one pencil → a hundred pencils raining down.
Nenek comes home, laughs, puts everything back, whistles, and only the apple comes out. Last page: Nenek wears the hat again and it says *Kwek!*
Refrain: *Blub, blub, blub!* and *Yang keluar…* so the child can predict the page turn. Tap the hat to shake it.
Rules: max 7 words per sentence, max 5 sentences per page, no direct speech, no speech or thought bubbles. About 98 different words, above the 25 to 40 in the rule.

### Art (paper-theatre redraw, 2026-12-24)

Same kit and cast rules as the other redrawn books (`tools/paper-theatre/`, pages in `topi-ungu-nenek.js`).

- **The cast:** Dodi and Nenek are `anak()` in `chars.js`, the same build as Kiki and Ibu (one-piece arms, round hands, the same face). Nenek is a grown-up with grey hair in a bun, round glasses and a purple dress. New: the hat `topi()` (worn, or upside down with the opening on top), `bebek()`, `kambing()`, `gurita()` (eight tube legs, a sock on each foot) and the walking boots `sepatu()`.
- **Nenek's house** is the same on every page: warm wall with a cut-paper border, window with curtains, wooden floor; evening light on p.15.
- Every hat is still `data-w="topi"`, so tapping it shakes it. The site uses baked WebP pictures (`site/gambar/topi-ungu-nenek/`, about 0.8 MB, loaded page by page). Print from a vector build.

## Hujan Kerupuk (B2, 16 pages)

A cloudy afternoon in Bimo's kampung, and kerupuk rain down instead of water. Above the clouds a clumsy green giant (a friendly nod to Buto Ijo) is eating lunch and has knocked over his jar, then the kecap, then rice and a fried egg that lands on Pak Darto's head like a hat.
Bimo climbs the guava tree and shouts; the giant blushes, wipes the kampung with his napkin, and leaves the kerupuk as a gift. Evening feast. Last page: the giant's es teh glass tips and the rain tastes sweet.
Rules: max 9 words per sentence, max 7 sentences per page, simple and coordinate sentences only, no dialogue. 16 pages is under the 24 to 48 in the rule, like Ke Mana Bulan Pergi?.

### Art for Hujan Kerupuk (paper-theatre redraw, 2026-12-24)

Same kit and cast rules as the other redrawn books (`tools/paper-theatre/`, pages in `hujan-kerupuk.js`).

- **The cast:** Bimo, Bu Siti and Pak Darto are `anak()` in `chars.js`, the same build as Kiki and Ibu. Bu Siti wears a green jilbab (the same drawing as Sari's), Pak Darto a moustache and a dotted shirt. New: the green giant `raksasa()`, drawn from the waist up, whose arms are given as hand positions and bend at the elbow by themselves, and Si Oyen, the orange cat `kucing()` (standing, jumping, sitting full).
- **The kampung** (three houses, road, rain clouds) and the giant's table above the clouds are the same throughout.
- Kept for the taps: Si Oyen on p.4 (`#cat4`), Bimo in the tree on p.9 (`#b9`), the napkin on p.12. On p.16 Bimo now sticks his tongue out, as the text says.
- The site uses baked WebP pictures (`site/gambar/hujan-kerupuk/`, about 1.2 MB, loaded page by page). Print from a vector build.
