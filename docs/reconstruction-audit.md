# Reconstruction audit
Rollback: 0dda1f913c3e06ccac598b54081362177f5657e5
808: Roland service notes https://www.manualslib.com/manual/1294765/Roland-Tr-808.html?page=6 ; twin snare resonators, amplitude-dependent tom pitch, noise tail. 49.5 Hz kick model target from https://raygum.com/research/roland-tr-808-monograph .
909: https://www.polynominal.com/site/studio/gear/drum/roland-tr909/roland-tr909-service-manual.pdf ; 30 kHz hat PCM clock, envelope restoration. Procedural substitute remains, not original PCM.
CR78: https://analogpolyphonic.com/public/files/roland-cr-78-service-notes.pdf ; calibration frequencies and decay endpoints used as provisional targets. Decay conversion assumes -40 dB, not specified by manual.
SR88: https://www.vintagesynth.com/soundmaster/memory-rhythm-sr-88 ; four native voices, other lanes extensions.
KR55, SR88 and 606 numerical parameters provisional; no verified circuit extraction or reference audio. All models require listening validation. No exact emulation claim. Cache limited to 48 buffers per context for vintage engine; initial generation synchronous. Classic and DRIFT untouched.
