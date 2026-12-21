/*---
description: go-quickjs TestTemporalDurationRound
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.Duration(0, 0, 0, 5, 5, 5, 5, 5, 5, 5).round({ largestUnit: "hours", smallestUnit: "minutes" }).toString()
;
checkEval(new Temporal.Duration(0, 0, 0, 3, 12).round({ smallestUnit: "hours", roundingIncrement: 8, roundingMode: "halfEven", relativeTo: new Temporal.PlainDate(1970, 1, 1) }).toString(), "P3DT8H");
checkEval(new Temporal.Duration(0, 1, 0, 1).round({ largestUnit: "weeks", smallestUnit: "weeks", roundingIncrement: 6, roundingMode: "ceil", relativeTo: new Temporal.PlainDate(2024, 1, 1) }).toString(), "P6W");
checkEval(new Temporal.Duration(1, 0, 0, 0, 24).round({ largestUnit: "years", relativeTo: { year: 2021, month: 10, day: 28, timeZone: "UTC" } }).toString(), "P1Y1D");
checkEval(new Temporal.Duration(0, 0, 0, 1).round({ largestUnit: "seconds",
			relativeTo: "1952-10-15T23:59:59-11:20[Pacific/Niue]" }).seconds, "86420");
checkEval(new Temporal.Duration(0, 0, 0, 0, 13).round({ largestUnit: "years",
			smallestUnit: "hours", roundingIncrement: 12, roundingMode: "ceil",
			relativeTo: "2024-03-10T00:00:00[America/New_York]" }).toString(), "P1DT12H");
checkEval(new Temporal.Duration(0, 0, 0, 0, -12, -30).round({ largestUnit: "days",
			smallestUnit: "days", roundingMode: "halfExpand",
			relativeTo: "2025-11-02T01:00:00-08:00[America/Vancouver]" }).toString(), "-P1D");
checkEval(new Temporal.Duration(1).round({smallestUnit: "months",
			relativeTo: new Temporal.PlainDate(2020, 2, 29)}).toString(), "P1Y");
try {
		new Temporal.Duration(0, 0, 0, 0, 0, 5).round({
			smallestUnit: "minutes",
			relativeTo: new Temporal.ZonedDateTime(8640000000000000000000n, "UTC")
		});
	} catch (e) { e.name }
;
try {
		new Temporal.Duration().round({
			largestUnit: "days",
			smallestUnit: "minutes",
			relativeTo: new Temporal.ZonedDateTime(8640000000000000000000n, "UTC")
		});
	} catch (e) { e.name }
;
checkEval((0, eval)("try {\n\t\tnew Temporal.Duration(1).round({\n\t\t\tsmallestUnit: \"years\",\n\t\t\trelativeTo: { era: \"ad\", eraYear: Infinity, month: 5, day: 2,\n\t\t\t\tcalendar: \"gregory\" }\n\t\t});\n\t} catch (e) { e.name }"), "RangeError");

;__ce.end(undefined);
