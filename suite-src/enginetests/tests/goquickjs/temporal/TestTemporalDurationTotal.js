/*---
description: go-quickjs TestTemporalDurationTotal
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.Duration(1).total({ unit: "days", relativeTo: new Temporal.PlainDate(2021, 12, 15) })
;
checkEval(new Temporal.Duration(1, 0, 0, 0, 1).total({ unit: "years", relativeTo: new Temporal.PlainDate(2020, 2, 29) }), "1.0001141552511414");
checkEval(new Temporal.Duration(0, 1, 0, 0, 10).total({ unit: "months", relativeTo: new Temporal.PlainDate(2020, 1, 31) }), "1.0134408602150538");
checkEval(new Temporal.Duration(0, 0, 1, 0, 1).total({ unit: "days", relativeTo: new Temporal.ZonedDateTime(0n, "UTC") }), "7.041666666666667");
checkEval(new Temporal.Duration(0, 0, 0, 1).total({ unit: "seconds",
			relativeTo: "1952-10-15T23:59:59-11:20[Pacific/Niue]" }), "86420");
checkEval((0, eval)("try {\n\t\tnew Temporal.Duration(0, 0, 0, 0, 0, 0, 0, 0, 0, 1).total({\n\t\t\tunit: \"nanoseconds\",\n\t\t\trelativeTo: new Temporal.ZonedDateTime(8640000000000000000000n, \"UTC\")\n\t\t});\n\t} catch (e) { e.name }"), "RangeError");

;__ce.end(undefined);
