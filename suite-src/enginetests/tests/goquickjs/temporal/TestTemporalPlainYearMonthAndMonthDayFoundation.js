/*---
description: go-quickjs TestTemporalPlainYearMonthAndMonthDayFoundation
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.PlainYearMonth(2019, 10).toString()
;
checkEval(new Temporal.PlainYearMonth(2019, 10, "iso8601", 31).toString({calendarName: "always"}), "2019-10-31[u-ca=iso8601]");
checkEval(Temporal.PlainYearMonth.from("2019-10-31").toString({calendarName: "always"}), "2019-10-01[u-ca=iso8601]");
checkEval(Temporal.PlainYearMonth.compare(new Temporal.PlainYearMonth(2019, 10, "iso8601", 1), new Temporal.PlainYearMonth(2019, 10, "iso8601", 2)), "-1");
checkEval(new Temporal.PlainYearMonth(2024, 2).daysInMonth, "29");
checkEval(new Temporal.PlainYearMonth(2019, 10).with({month: 9}).toString(), "2019-09");
checkEval(new Temporal.PlainYearMonth(2019, 10).add({years: 1, months: 4}).toString(), "2021-02");
checkEval(new Temporal.PlainYearMonth(2019, 10).subtract("P1Y4M").toString(), "2018-06");
checkEval(new Temporal.PlainYearMonth(2019, 1).until(new Temporal.PlainYearMonth(2021, 9), {smallestUnit: "years", roundingMode: "halfExpand"}).toString(), "P3Y");
checkEval(new Temporal.PlainYearMonth(2021, 9).since(new Temporal.PlainYearMonth(2019, 1), {largestUnit: "months"}).toString(), "P32M");
checkEval(new Temporal.PlainYearMonth(2024, 2).toPlainDate({day: 29}).toString(), "2024-02-29");
checkEval((() => {
			const value = Temporal.PlainYearMonth.from({ calendar: "hebrew",
				year: 5784, monthCode: "M05L" });
			return [value.toString(), value.year, value.month, value.monthCode,
				value.daysInMonth, value.daysInYear, value.monthsInYear,
				value.inLeapYear].join("|");
		})(), "2024-02-10[u-ca=hebrew]|5784|6|M05L|30|383|13|true");
checkEval(Temporal.PlainYearMonth.from({ calendar: "hebrew", year: 5784,
			monthCode: "M05L" }).add({ years: 1 }).toString(), "2025-03-01[u-ca=hebrew]");
checkEval(Temporal.PlainYearMonth.from({ calendar: "coptic", year: 1739,
			monthCode: "M13" }).add({ months: 1 }).toString(), "2023-09-12[u-ca=coptic]");
checkEval((() => {
			const start = Temporal.PlainYearMonth.from({ calendar: "hebrew",
				year: 5783, monthCode: "M07" });
			const end = Temporal.PlainYearMonth.from({ calendar: "hebrew",
				year: 5793, monthCode: "M07" });
			return [start.until(end, { largestUnit: "months" }),
				end.since(start, { largestUnit: "years" })].join("|");
		})(), "P124M|P10Y");
checkEval(Temporal.PlainYearMonth.from({ calendar: "hebrew", year: 5784,
			monthCode: "M05L" }).toPlainDate({ day: 40 }).toString(), "2024-03-10[u-ca=hebrew]");
checkEval(new Temporal.PlainMonthDay(2, 29).toString(), "02-29");
checkEval(new Temporal.PlainMonthDay(10, 31, "iso8601", 2019).toString({calendarName: "always"}), "2019-10-31[u-ca=iso8601]");
checkEval(Temporal.PlainMonthDay.from("2019-10-31").toString({calendarName: "always"}), "1972-10-31[u-ca=iso8601]");
checkEval(new Temporal.PlainMonthDay(1, 31).with({month: 2}).toString(), "02-29");
checkEval(new Temporal.PlainMonthDay(2, 29).toPlainDate({year: 2024}).toString(), "2024-02-29");
checkEval(new Temporal.PlainDate(2024, 2, 29).toPlainYearMonth().toString(), "2024-02");
checkEval(new Temporal.PlainDate(2024, 2, 29).toPlainMonthDay().toString(), "02-29");
checkEval(Temporal.PlainDate.from({year: 2024, month: 2, day: 29, calendar: new Temporal.PlainYearMonth(2000, 1)}).calendarId, "iso8601");
checkEval(Temporal.PlainDate.from({year: 2024, month: 2, day: 29, calendar: new Temporal.PlainMonthDay(1, 1)}).calendarId, "iso8601");
checkEval(Temporal.ZonedDateTime.from("2019-05-17T12:34Z[UTC]").toString(), "2019-05-17T12:34:00+00:00[UTC]");
try { new Temporal.PlainYearMonth(-271821, 3) } catch (e) { e.name }
;
try { new Temporal.PlainYearMonth(2019, 2, "iso8601", 29) } catch (e) { e.name }
;
try { new Temporal.PlainMonthDay(9, 14, "iso8601", 275760) } catch (e) { e.name }
;
checkEval((0, eval)("try { Temporal.PlainMonthDay.from({month: 2, day: 29, year: 2023}, {overflow: \"reject\"}) } catch (e) { e.name }"), "RangeError");

;__ce.end(undefined);
