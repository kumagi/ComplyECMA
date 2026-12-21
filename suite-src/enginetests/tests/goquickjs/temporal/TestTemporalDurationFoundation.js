/*---
description: go-quickjs TestTemporalDurationFoundation
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.Duration().toString()
;
checkEval(new Temporal.Duration(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).toString(), "P1Y2M3W4DT5H6M7.00800901S");
checkEval(Temporal.Duration.from({ hours: 1, minutes: 30 }).toJSON(), "PT1H30M");
checkEval(Temporal.Duration.from("-PT1H30M").abs().toString(), "PT1H30M");
checkEval(Temporal.Duration.from("PT1H30M").negated().toString(), "-PT1H30M");
checkEval(Temporal.Duration.from("PT1.03125H").toString(), "PT1H1M52.5S");
checkEval(Temporal.Duration.from("-PT1.5M").toString(), "-PT1M30S");
checkEval(Temporal.Duration.from("p1y1m1dt1h1m1.123456789s").toString(), "P1Y1M1DT1H1M1.123456789S");
checkEval(Temporal.Duration.from({years: 9, hours: 5}).with({years: 2, minutes: 3}).toString(), "P2YT5H3M");
checkEval(Temporal.Duration.from({days: 1, hours: 12}).total("hours"), "36");
checkEval(Object.is(new Temporal.Duration(-0).years, 0), "true");
checkEval(new Temporal.Duration().blank, "true");
checkEval(new Temporal.Duration(0, 0, 0, 0, -1).sign, "-1");
checkEval(new Temporal.Instant(1n).add({ seconds: 1, nanoseconds: 2 }).epochNanoseconds.toString(), "1000000003");
checkEval(new Temporal.Instant(1n).subtract(Temporal.Duration.from("PT1S")).epochNanoseconds.toString(), "-999999999");
checkEval(new Temporal.Instant(0n).add("PT1.03125H").epochNanoseconds.toString(), "3712500000000");
checkEval(new Temporal.Instant(0n).add({nanoseconds: 9007199254740990976}).epochNanoseconds.toString(), "9007199254740990976");
try { new Temporal.Duration(0, 0, 0, 0, -1, 1) } catch (e) { e.name }
;
try { Temporal.Duration.from({}) } catch (e) { e.name }
;
checkEval((0, eval)("try { new Temporal.Instant(0n).add({ days: 1 }) } catch (e) { e.name }"), "RangeError");

;__ce.end(undefined);
