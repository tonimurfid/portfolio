# Design Direction: `portfolio-tonimurfid.vercel.app`

## Design Read and Dials
- **Read:** Portfolio of an AI/ML engineer and medical imaging researcher, for technical recruiters and academic PIs.
- **Dial:** `ENERGY 5 / RHYTHM 5 / MOTION 2`
- **Thesis:** The portrait sets the identity and the measurements are the artwork. The palette stays constant while the portrait can change.

## Why Wave 4
Wave 3 was tidy but anonymous: black text on white, thin rules, one teal accent, and no images. It could have belonged to anyone.

## References Mixed (DesignCode skills)
- `documentary-brutalist-agency`: oversized name layered with photography.
- `editorial-portfolio-chapters`: one full-bleed colour field per project.

Pacing and technique only. No layout, copy, or asset is reused.

## Decision Log
- **Palette:** Night (`#16110E`), sunlight (`#F2914A`), batik blue (`#AEBCE6`), tree green (`#B5C99A`), white. Hues were first sampled from an earlier batik portrait and raised in saturation. The hero uses batik blue because the warm skin tones stand out against it. Night text on every colour field is at least 7.9:1.
- **Typography:** `Archivo` for everything. Contrast comes from scale and weight, not from pairing fonts.
- **Hero:** The name sits between the colour field and the cut-out portrait. The background was removed by a segmentation model; the face is not generated or retouched. The top line fits beside the head so no letter is hidden, and the last name turns white where it crosses the blazer. The portrait is a studio photo with a plain wall behind it, so there is no control to reveal the original.
- **Work:** Each chapter shows its real result: the drafting time, one dot for each of the 245 overlapping IDs, the error value, or a screenshot of the live product. The domain filter is gone, since five projects do not need one.
- **Experience:** One disclosure row per role with its bar on a shared time scale. Full detail stays available.
- **Research:** Bars show what accuracy remains and what was lost, starting at chance level.
- **Competitions:** Type size follows the placing. The win carries a real photo from the final.
- **Copy rules:** No eyebrows, section numbers, middle dots, or decorative arrows. `typeset()` renders `->` and `+/-` as "to" and "±".
- **Surfaces:** Flat and square. No shadows, blur, gradients, or glass.
- **Motion:** Bars that draw on scroll, and hover states. All off or instant under reduced motion.
