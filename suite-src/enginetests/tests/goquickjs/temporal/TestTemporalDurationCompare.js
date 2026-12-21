/*---
description: go-quickjs TestTemporalDurationCompare
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Temporal.Duration.compare({ months: 1 }, { days: 30 }, { relativeTo: new Temporal.PlainDate(2018, 4, 1) })
;
checkEval(Temporal.Duration.compare({ months: 1 }, { days: 30 }, { relativeTo: new Temporal.PlainDate(2018, 3, 1) }), "1");
checkEval(Temporal.Duration.compare({ days: 1 }, { hours: 24 }, { relativeTo: new Temporal.ZonedDateTime(1541302200000000000n, "America/Los_Angeles") }), "1");
checkEval(Temporal.Duration.compare(new Temporal.Duration(5, 5, 5), new Temporal.Duration(5, 5, 5)), "0");
checkEval((0, eval)("try {\n\t\tTemporal.Duration.compare({ months: 1 }, { days: 30 });\n\t} catch (e) { e.name }"), "RangeError");

;__ce.end(undefined);
