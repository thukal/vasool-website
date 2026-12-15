# Demo clips for blog posts and landing pages

Short (10–15 s), silent, phone-sized MP4s that show one Vasool flow, rendered
from an HTML mock-up — the same approach as the feature demo videos in
`vasool-admin` (`internal/web/static/demos/`), plus captions and an end card.

## Make a clip

1. Copy `diwali-late-joiners.html` as a starting point. Keep the page at
   **390×844 CSS px** and keep all motion inside a global `render(t)`
   function (t = seconds). Never use CSS animations or timers — every frame
   must be a pure function of `t`, so renders are deterministic.
2. Set the length with `<meta name="clip-duration" content="15">`.
3. **Copy screen titles and labels from the app**
   (`vasool/app/src/locales/en.json`), so the clip matches what a customer
   will actually see. Use made-up customer names, never real ones.
4. Render (macOS only — uses the system WebKit and AVFoundation, no ffmpeg):

   ```sh
   swiftc -O scripts/demo-clips/render.swift -o /tmp/render-clip
   /tmp/render-clip scripts/demo-clips/<clip>.html \
     public/blog/<clip>-demo.mp4 public/blog/<clip>-demo-poster.png 6.9
   sips -Z 600 public/blog/<clip>-demo-poster.png   # shrink the poster
   ```

   The last argument is the second used for the poster frame. Output is
   780×1688 H.264 at 30 fps, roughly 60 KB per second.

5. Embed it in the post:

   ```html
   <figure>
     <video src="/blog/<clip>-demo.mp4" poster="/blog/<clip>-demo-poster.png"
       controls muted playsinline preload="none" aria-label="What the clip shows"
       style="max-width: 360px; margin-inline: auto; display: block; border-radius: 16px;"></video>
     <figcaption>One-line description.</figcaption>
   </figure>
   ```

## Clip shape that works

- 3 scenes of 3–4 s each, then a 2–3 s end card with the product page URL.
- One dark caption bar per scene, in the empty lower half of the screen,
  saying the point of that scene in under ten words.
- Only show behaviour that exists in the app today; if a feature is switched
  on per company, the post around the clip must say so.
