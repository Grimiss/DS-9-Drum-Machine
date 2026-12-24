# DSM9 percussion voice revision: research and acceptance
24 December 2026. Preserve the kick, snare, clap, tom synthesis, project data, device layouts, routing, sample imports and trigger/choke behavior from a387f99.

## Evidence and implementation
These are **independently authored behavioral instrument models**, not measured circuit emulations, copies of firmware or recordings of the named machines. No manufacturer sample/ROM content is included. Numerical frequencies, envelopes, gains, filters and extended voices are DSM9 engineering choices; only the qualitative architecture is informed by the references.

| DSM9 kit | Documented hardware character | DSM9 implementation targets |
|---|---|---|
| Circuit 08 | Roland's all-analog 808 uses square-oscillator metallic excitation with parallel filtering/envelopes, separate resonant clave/rim and two-tone cowbell circuits. | Six-component metal bank, separate short/long hats, independently voiced cymbal tail bands, dark alternate cymbal (extension), woody clave, two-tone cowbell and rimshot. |
| Circuit 09 | Service notes confirm PCM acoustic recordings for HH, crash and ride, with analog envelope/level processing. No native clave. | Original noise-resonator approximations, separate crash wash and bell-like ride, distinct hats, rimshot and illustrative wood/shaker extensions; **not authentic 909 ROM playback**. Accurate PCM-based sounds would require user-authorized source samples. |
| Compact 06 | 606 service block diagram describes six oscillator circuits and separate cymbal/hat filtering, level and envelope stages. No factory claves or auxiliary percussion. | Thinner and higher-frequency filtered metal bank; tight hat vs open shimmer, cymbal and short splash; added clave/rim/metal tap as extensions. |
| Compurhythm 78 | 1979 service notes separate noise, cymbal, cowbell, metallic beat; Roland lists maracas, claves and other percussion. | Resonant noise hat/cymbal, distinct metallic beat, maracas, claves and cowbell. Open hat is a DSM9 extension. |
| Rhythm 55 | Korg's manual lists two hats, a cymbal, claves, cowbell and conga family. Service circuit analysis identifies ring-derived metallic excitation. | Ring-modulated square pairs, two filtered envelope branches for cymbal, short ring accent extension; woody claves, cowbell, low conga. |
| Memory 88 | Owner manual lists just bass drum, snare, HH and cymbal. No reliable measured circuit transfer functions found. | Conservative fizzy noise hat and cymbal approximation. Other voices identified as DSM9 extensions, existing factory muting of non-original lanes retained. |
| DSM9 Original / Drift | Original Sound Factory instruments, no historical hardware fidelity claim. | Original balanced metallic wash, bell ride, claves, two distinct percussion slots; Drift emphasizes longer, softer filtered textures and contrasting dust and bell sounds. |

References (documentation only, no audio source downloads):
- [Roland TR-808 Service Notes, voicing diagrams](https://www.manualslib.com/manual/1217113/Roland-Tr-808.html)
- [Werner, Abel & Smith, physical modeling of the TR-808 cymbal](https://pure.qub.ac.uk/en/publications/the-tr-808-cymbal-a-physically-informed-circuit-bendable-digital-/)
- [Werner et al., cowbell circuit model](https://pure.qub.ac.uk/en/publications/more-cowbell-a-physically-informed-circuit-bendable-digital-model/)
- [Roland TR-909 Service Notes, p. 5](https://notebook.zoeblade.com/Downloads/Documentation/Roland/TR-909_service_notes.pdf#page=5)
- [Roland TR-909 history](https://www.roland.com/us/promos/roland_tr-909/)
- [Roland TR-606 Service Notes](https://analogpolyphonic.com/public/files/roland-tr-606-service-notes.pdf#page=3)
- [Roland CR-78 Service Notes, voicing circuits](https://notebook.zoeblade.com/Downloads/Documentation/Roland/CR-78_service_notes.pdf#page=13)
- [Roland CR-78 tech specs](https://support.roland.com/hc/en-us/articles/201934399-CR-78-Technical-Specifications)
- [Korg KR-55 owner's manual](https://www.korg.com/us/support/download/product/1/397/)
- [KR-55 original service schematic scan](https://www.fichier-pdf.fr/2010/05/18/3ql09wz/) and [independent circuit analysis with schematic excerpts](https://electricdruid.net/analogue-drums-korg-kr-55/)
- [Soundmaster SR-88 owner manual](https://www.manualslib.com/manual/4357325/Soundmaster-Sr-88.html)

## Evaluation (actual listening pending)
Audition individual sounds on Mike's usual Windows system without pedals. Compare each kit at comparable playback level and default tune/decay/tone; A/B percussion and cymbals must be distinguishable. Confirm closed hat cuts open tail, crash has a longer wash than a short cymbal, ride has a defined attack and less wash, clave is a distinct short wooden attack. Confirm Tune, Tone, Decay and Drive affect the expected voice, and samples still use the existing playback path. Verify SR-88 original lane muting. Check CPU during simultaneous hats and cymbal tails; then verify the four-view layout and Studio routing separately. Automated tests verify graph scheduling/routing, not audible authenticity. Keep baseline available for rollback.
