/*---
description: jint DurationRoundCalendarTests::AnIsoRelativeToRoundsExactlyAsItDid
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.Duration(0, 0, 0, 10000).round({ largestUnit: 'year', relativeTo: '1990-01-01' })
;
checkEval(new Temporal.Duration(0, 0, 0, 10000).total({ unit: 'year', relativeTo: '1990-01-01' }), "27.378082191780823");

;__ce.end(undefined);
