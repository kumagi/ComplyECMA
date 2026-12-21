/*---
description: go-quickjs TestTemporalPlainMonthDayNonISOCalendars
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Temporal.PlainMonthDay.from({ calendar: "hebrew",
			monthCode: "M05L", day: 1 }).toString()
;
checkEval(Temporal.PlainMonthDay.from("2023-01-01[u-ca=hebrew]").toString(), "1972-12-13[u-ca=hebrew]");
checkEval(Temporal.PlainMonthDay.from({ calendar: "chinese",
			monthCode: "M02L", day: 30 }).toString(), "1972-04-13[u-ca=chinese]");
checkEval(Temporal.PlainMonthDay.from({ calendar: "hebrew",
			monthCode: "M11", day: 4 }).with({ monthCode: "M10" }).monthCode, "M10");
checkEval(Temporal.PlainMonthDay.from({ calendar: "hebrew",
			monthCode: "M11", day: 4 }).toPlainDate({
				era: "am", eraYear: 5784 }).toString(), "2024-08-08[u-ca=hebrew]");
checkEval(Temporal.PlainDate.from({ calendar: "hebrew", year: 5784,
			monthCode: "M05L", day: 1 }).toPlainMonthDay().monthCode, "M05L");
try { Temporal.PlainMonthDay.from({ calendar: "hebrew",
			month: 8, day: 1 }) } catch (e) { e.name }
;
try { Temporal.PlainMonthDay.from({ calendar: "gregory", era: "ce",
			eraYear: 2024, year: 2023, monthCode: "M01", day: 1 }) } catch (e) { e.name }
;
checkEval((0, eval)("try { Temporal.PlainMonthDay.from({ calendar: \"chinese\",\n\t\t\tmonthCode: \"M01L\", day: 29 }, { overflow: \"reject\" }) } catch (e) { e.name }"), "RangeError");

;__ce.end(undefined);
