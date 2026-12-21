/*---
description: go-quickjs TestTemporalInstantDifferenceAndRounding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.Instant(0n).until(new Temporal.Instant(3723500600700n)).toString()
;
checkEval(new Temporal.Instant(0n).until(new Temporal.Instant(3723500600700n), {largestUnit: "hour"}).toString(), "PT1H2M3.5006007S");
checkEval(new Temporal.Instant(0n).until(new Temporal.Instant(3723500600700n), {smallestUnit: "second", roundingMode: "halfExpand"}).toString(), "PT3724S");
checkEval(new Temporal.Instant(0n).since(new Temporal.Instant(3723500600700n), {smallestUnit: "second", roundingMode: "ceil"}).toString(), "-PT3723S");
checkEval(new Temporal.Instant(3723500600700n).round("second").toString(), "1970-01-01T01:02:04Z");
checkEval(new Temporal.Instant(3723500600700n).round({smallestUnit: "minute", roundingIncrement: 15, roundingMode: "floor"}).toString(), "1970-01-01T01:00:00Z");

;__ce.end(undefined);
