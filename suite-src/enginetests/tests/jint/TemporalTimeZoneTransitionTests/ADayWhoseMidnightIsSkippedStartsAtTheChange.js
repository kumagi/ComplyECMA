/*---
description: jint TemporalTimeZoneTransitionTests::ADayWhoseMidnightIsSkippedStartsAtTheChange
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var start = Temporal.ZonedDateTime.from('2024-09-08T12:00[America/Santiago]').startOfDay();
;
checkEval(start.toPlainDate().toString(), "2024-09-08");
checkEval(start.offset, "-03:00");

;__ce.end(undefined);
