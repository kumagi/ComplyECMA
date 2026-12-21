/*---
description: go-quickjs TestTemporalDurationAddSubtract
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Temporal.Duration.from({ days: 1, minutes: 5 }).add("P2DT5M").toString()
;
checkEval(new Temporal.Duration(0, 0, 0, 0, -60).add({ days: -1 }).toString(), "-P3DT12H");
checkEval(Temporal.Duration.from("P3DT1H10M").subtract({ minutes: 15 }).toString(), "P3DT55M");
checkEval(Temporal.Duration.from({ nanoseconds: Number.MAX_SAFE_INTEGER }).add({ nanoseconds: 2, days: 1 }).nanoseconds, "993");
try { new Temporal.Duration(1).add(new Temporal.Duration()) } catch (e) { e.name }
;
checkEval((0, eval)("try { Temporal.Duration.from({ seconds: Number.MAX_SAFE_INTEGER }).add(Temporal.Duration.from({ seconds: Number.MAX_SAFE_INTEGER })) } catch (e) { e.name }"), "RangeError");

;__ce.end(undefined);
