# Ignivance image brief

## How images get onto the site

1. Put original artwork in `design-source/scenes/` (any of .png, .jpg, .webp; double extensions such
   as `hero-back.jpg.png` are fine). This folder is not deployed.
2. Run `python scripts/prepare-scenes.py`. It writes optimised WebP files to `public/scenes/` under
   the names the site uses, cleans the growth-stage halos, aligns the bird frames and growth stages,
   and creates the site icon, logo mark, social image and loading image.
3. If a scene photo is replaced, re-check the positions in `src/data/tree-layout.ts` (service tags,
   project fruit), `src/data/technologies.ts` (technology icons) and `ON_PHOTO` in
   `src/components/home/Roots.tsx` (principle markers). All are percentages of the photo.

The script maps the delivered names to the site's names, for example `hero-front` (the ancient tree)
to `hero-tree`, `Lush Forest Floor Border` to `hero-front`, `about-roots` to `roots`,
`contact-seed` to `seed-sunrise`, and `*-hero` to `page-*`. See `main()` in the script for the full list.

Every scene image the new site needs. Put finished files in `ignivance/public/scenes/` using the
exact file names below. The site already has a slot for each one: drop a file in and it appears.
Until a file exists, its slot shows a plain colour wash so the page still works.

## Rules for every image

- **One world.** The same forest, the same bird and the same light in every scene, so the story reads
  as one continuous journey.
- **Light.** Early-morning sun from the upper right, soft mist, warm gold highlights, deep natural
  greens. Keep the colour grade identical across all scenes.
- **The bird.** One species throughout. A warm-toned songbird like the one in the mockup
  (orange breast, grey-brown wings) works well.
- **Nothing written in the image.** No text, logos, labels, tags or watermarks. I add all words,
  service names and client logos in code so they stay sharp, editable and readable by search engines.
- **No people's faces.**
- **Size.** At least the sizes listed. Bigger is fine. Deliver PNG (needed for transparent files) or
  high-quality JPG. I convert everything to AVIF/WebP and resize it for phones.
- **Text space.** Where a brief says "keep the left 45% calm", that part holds the headline. It should
  be soft and low in detail, not empty.
- **Licence.** If you use an AI image tool or stock site, make sure its terms allow commercial use on
  a business website.

"Transparent" means a PNG with a see-through background around the subject.

## Homepage

| # | File name | Size (px) | Transparent | What it shows |
|---|-----------|-----------|-------------|---------------|
| 1 | `hero-back.jpg` | 2880 × 1620 | No | Distant misty forest and sky at sunrise, sun rays from the upper right. The back layer of the hero. |
| 2 | `hero-tree.png` | 2880 × 1620 | Yes | A large ancient tree with mossy roots, placed right of centre. Keep the left 45% empty (transparent). |
| 3 | `hero-front.png` | 2880 × 700 | Yes | Foreground ferns, grass and moss along the bottom edge, slightly out of focus. |
| 4 | `bird-1.png`, `bird-2.png`, `bird-3.png` | 1200 wide | Yes | The bird in flight, side view facing right: wings up, wings level, wings down. Same bird, same size and angle in all three, so I can animate the wingbeat. |
| 5 | `bird-seed-1.png`, `bird-seed-2.png`, `bird-seed-3.png` | 1200 wide | Yes | The same three wing poses, with the bird holding a small glowing golden seed in its beak. |
| 6 | `bird-perched.png` | 1200 wide | Yes | The same bird perched, facing right, seed in beak, head slightly lowered. |
| 7 | `seed.png` | 800 × 800 | Yes | The glowing seed on its own: a warm golden acorn-like seed with a soft glow. |
| 8 | `forest-floor.jpg` | 2880 × 1400 | No | Close view of a sunlit forest floor with moss and soil, a mossy branch across the upper left. Keep the right 40% calm. The seed lands here. |
| 9 | `grow-1.png` to `grow-5.png` | 1600 × 1600 | Yes | Five growth stages on the same small soil mound, same camera angle and light: (1) seed on soil, (2) seed cracking with a tiny root, (3) sprout with two leaves, (4) young sapling, (5) small mature tree. The soil mound must sit in the same spot in all five so they line up. |
| 10 | `roots.jpg` | 2880 × 1620 | No | Underground cross-section: dark rich soil with a large root system spreading across the frame, the roots softly glowing gold. Keep the left 40% darker and calm. |
| 11 | `service-tree.png` | 2400 × 2000 | Yes | A magnificent wide tree with seven clearly separate main branches spreading left and right. I hang a service name from each branch, so leave clear air below each branch tip. |
| 12 | `service-back.jpg` | 2880 × 1620 | No | Soft sunlit forest background for behind `service-tree.png`, out of focus. |
| 13 | `project-canopy.jpg` | 2880 × 1620 | No | Looking at the lower canopy of the same tree: thick branches with leaves, sun behind. Leave six to eight clear spots below branches where fruit can hang. Keep the left 40% calm. |
| 14 | `fruit.png` | 800 × 800 | Yes | One blank fruit: a glowing golden apple-like fruit with a tiny stem and leaf, front-facing with a smooth flat-looking front so a logo can sit on it. |
| 15 | `tech-branch.jpg` | 2880 × 1200 | No | A single long mossy branch running across the frame, dark green blurred forest behind with soft bokeh. Keep the right 40% calm. |
| 16 | `orb.png` | 600 × 600 | Yes | A clear glass bubble or dewdrop with soft highlights, empty inside. I place technology icons inside it. |
| 17 | `valley.jpg` | 2880 × 1620 | No | Wide view: misty mountains and forest at sunrise, a small glowing sapling growing from a mossy rock in the lower left. Keep the right 45% calm. Used for "Why Ignivance" and the final call to action. |
| 18 | `forest-wide.jpg` | 2880 × 1000 | No | Very wide forest panorama at sunrise, seen from above the trees. Used behind the footer. |
| 19 | `wood-tag.png` | 900 × 320 | Yes | One blank wooden plaque hanging from two short ropes, warm wood with natural grain. I write service names on it. |

## Phone versions

Phones are tall, so these scenes need their own portrait crop. Same scene, recomposed: the subject in
the lower half and calm space in the upper half for the text.

| File name | Size (px) | Same scene as |
|-----------|-----------|---------------|
| `hero-mobile.jpg` | 1290 × 2796 | 1 to 3 combined into one image |
| `roots-mobile.jpg` | 1290 × 2796 | 10 |
| `valley-mobile.jpg` | 1290 × 2796 | 17 |

## Inner page headers

Wide, calm images with the subject on the right, used as the header of each page.

| File name | Size (px) | What it shows |
|-----------|-----------|---------------|
| `page-about.jpg` | 2880 × 1200 | Close-up of mossy bark and roots in morning light |
| `page-services.jpg` | 2880 × 1200 | Looking up into a sunlit canopy |
| `page-projects.jpg` | 2880 × 1200 | A branch with several glowing golden fruits, blurred forest behind |
| `page-careers.jpg` | 2880 × 1200 | A row of young saplings growing in sunlight |
| `page-contact.jpg` | 2880 × 1200 | The glowing seed resting on soil at sunrise |

## Motion clips (optional, for the most realistic result)

Still images make the site photographic. These clips make it move like the real thing. The site uses each
one automatically when it exists, and falls back to the still images above when it doesn't.
AI video tools (for example Runway, Kling or Veo) can produce these from the same style as your mockup.

### 1. The bird in flight: `bird-flight.webm` and `bird-flight.mp4`

- **What:** the same bird, side view facing right, flapping in place (no travelling across the frame;
  the site moves it). 2 to 4 seconds that loop seamlessly: the last frame flows into the first.
- **Background:** transparent. This needs two files, because browsers disagree:
  - `bird-flight.webm`: VP9 codec with alpha channel (Chrome, Edge, Firefox, Android).
  - `bird-flight.mp4`: HEVC codec with alpha channel (Safari on iPhone and Mac).
  If your tool can only export on a green screen, send that; it can be keyed out and converted.
- **Size:** 1000 px wide, 24 to 30 frames per second, no sound, under 1.5 MB each.
- **Also:** `bird-seed-flight.webm` / `.mp4`, the same clip with the glowing seed in its beak.

### 2. Seed growing into a tree: folder `growth/`

- **What:** one continuous growth shot on the same soil mound and camera angle: seed, cracking, root,
  sprout, sapling, young tree, mature tree in full leaf. The site plays it forwards and backwards as
  the visitor scrolls, so every frame must line up with the next.
- **Format:** numbered still frames: `growth/0001.webp`, `growth/0002.webp` ... up to `0090.webp`.
  60 to 90 frames is ideal. If you only have a video, send the video and it can be split into frames.
- **Size:** 1200 × 1200 px each, transparent or on a plain cream background (#F7F5EE), WebP around
  60 to 90 KB per frame (about 5 to 7 MB in total).

### 3. Living forest behind the hero: `hero-loop.webm` and `hero-loop.mp4`

- **What:** the hero forest (same view as `hero-back.jpg`) with gentle movement only: leaves stirring,
  light shifting, mist drifting. No birds (the site adds its own) and no camera movement.
- **Length:** 8 to 12 seconds, seamless loop, no sound.
- **Size:** 1920 × 1080 px, under 4 MB each. Used on larger screens only; phones keep the still image.

## Priority

If you want to see the site come alive quickly, make these first:
`hero-back.jpg`, `hero-tree.png`, `hero-front.png`, `bird-1/2/3.png`, `grow-1` to `grow-5.png`,
`project-canopy.jpg` and `fruit.png`.

For the biggest jump in realism after that: `bird-flight` (video) and the `growth/` frames.
