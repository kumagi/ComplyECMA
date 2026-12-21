/*---
description: lumen tests::temporal_duration_arithmetic_and_parsing
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Temporal.Duration.from('PT0.5H').toString()
;
checkEval(String(Temporal.Duration.from('PT0.5H').minutes), "30");
checkEval(String(Temporal.Duration.from('PT1.5S').milliseconds), "500");
checkEval(Temporal.Duration.from({ hours: 1 }).add({ minutes: -30 }).toString(), "PT30M");
checkEval(Temporal.Duration.from({ days: 1 }).subtract({ hours: 36 }).toString(), "-PT12H");

;__ce.end(undefined);
