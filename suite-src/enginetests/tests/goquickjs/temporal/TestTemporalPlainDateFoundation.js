/*---
description: go-quickjs TestTemporalPlainDateFoundation
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.PlainDate(2020.9, 2.8, 29.4).toString()
;
checkEval(Temporal.PlainDate.from("2019-03-15").toJSON(), "2019-03-15");
checkEval(Temporal.PlainDate.from("1976-11-18T15:23:30.1+00:00").toString(), "1976-11-18");
checkEval(Temporal.PlainDate.from("2000-05-02T15:23[UTC][u-ca=iso8601]").toString(), "2000-05-02");
checkEval(Temporal.PlainDate.from("2000-05-02T15:23[u-ca=iso8601][u-ca=discord]").calendarId, "iso8601");
checkEval(Temporal.PlainDate.from({year: 2021, month: 2, day: 31}).toString(), "2021-02-28");
checkEval(Temporal.PlainDate.from({year: 1976, monthCode: "M11", day: 18, calendar: "2020-01-01"}).calendarId, "iso8601");
checkEval(Temporal.PlainDate.compare("2020-01-01", "2019-12-31"), "1");
checkEval(new Temporal.PlainDate(2020, 12, 31).weekOfYear, "53");
checkEval(new Temporal.PlainDate(2021, 1, 1).yearOfWeek, "2020");
checkEval(new Temporal.PlainDate(2024, 2, 29).dayOfYear, "60");
checkEval(new Temporal.PlainDate(2000, 5, 2).toString({calendarName: "critical"}), "2000-05-02[!u-ca=iso8601]");
checkEval(new Temporal.PlainDate(1970, 1, 1).dayOfWeek, "4");
checkEval(new Temporal.PlainDate(2000, 5, 2, "GREGORY").calendarId, "gregory");
checkEval(new Temporal.PlainDate(2020, 2, 29).with({year: 2021}).toString(), "2021-02-28");
checkEval(new Temporal.PlainDate(2020, 1, 31).add({months: 1}).toString(), "2020-02-29");
checkEval(new Temporal.PlainDate(2020, 3, 1).subtract({days: 1}).toString(), "2020-02-29");
checkEval(new Temporal.PlainDate(2020, 1, 1).add({hours: 36}).toString(), "2020-01-02");
checkEval(new Temporal.PlainDate(2019, 1, 31).until(new Temporal.PlainDate(2019, 3, 30), {largestUnit: "months"}).toString(), "P1M30D");
checkEval(new Temporal.PlainDate(2019, 1, 29).until(new Temporal.PlainDate(2019, 2, 28), {largestUnit: "months"}).toString(), "P30D");
checkEval(Temporal.PlainDate.from({year: 1987, month: 7, day: 1,
			calendar: "chinese"}).monthCode, "M06L");
checkEval(Temporal.PlainDate.from({year: 2026, month: 1, day: 1,
			calendar: "chinese"}).daysInYear, "354");
checkEval(Temporal.PlainDate.from({year: 1770, monthCode: "M13", day: 5,
			calendar: "coptic"}).until(Temporal.PlainDate.from({year: 1771,
			monthCode: "M01", day: 5, calendar: "coptic"}),
			{largestUnit: "years"}).toString(), "P1M");
checkEval(new Temporal.PlainDate(2021, 9, 7).since(new Temporal.PlainDate(2019, 1, 8), {smallestUnit: "years", roundingMode: "halfExpand"}).toString(), "P3Y");
checkEval(new Temporal.PlainDate(2019, 1, 1).until(new Temporal.PlainDate(2020, 7, 2), {smallestUnit: "years", roundingMode: "halfEven"}).toString(), "P2Y");
checkEval(new Temporal.PlainDate(2020, 1, 1).withCalendar("15:23").calendarId, "iso8601");
checkEval(new Temporal.PlainDate(2020, 1, 1).toZonedDateTime({timeZone: "UTC", plainTime: "12:34:56.123456789"}).toString(), "2020-01-01T12:34:56.123456789+00:00[UTC]");
checkEval(new Temporal.PlainDate(2021, 3, 14).toZonedDateTime({timeZone: "America/New_York", plainTime: "02:30"}).toString(), "2021-03-14T03:30:00-04:00[America/New_York]");
checkEval(new Temporal.PlainDate(2021, 11, 7).toZonedDateTime({timeZone: "America/New_York", plainTime: "01:30"}).toString(), "2021-11-07T01:30:00-04:00[America/New_York]");
checkEval(new Temporal.PlainDate(2015, 10, 18).toZonedDateTime("America/Sao_Paulo").toString(), "2015-10-18T01:00:00-02:00[America/Sao_Paulo]");
checkEval(new Temporal.PlainDate(2020, 1, 1).toZonedDateTime("2021-08-19T17:30-12:12[+01:46]").timeZoneId, "+01:46");
checkEval(new Temporal.PlainDate(-271821, 4, 19).toString(), "-271821-04-19");
class D extends Temporal.PlainDate {}; checkEval(Object.getPrototypeOf(new D(2000, 1, 1)) === D.prototype, "true");
try { new Temporal.PlainDate(2021, 2, 29) } catch (e) { e.name }
;
try { new Temporal.PlainDate(-271821, 4, 18) } catch (e) { e.name }
;
try { Temporal.PlainDate.from({year: 2021, month: 2, day: 31}, {overflow: "reject"}) } catch (e) { e.name }
;
try { new Temporal.PlainDate(2000, 1, 1, "not-a-calendar") } catch (e) { e.name }
;
checkEval((0, eval)("try { new Temporal.PlainDate(2020, 1, 1).toZonedDateTime(\"2021-08-19T17:30-07:00:00\") } catch (e) { e.name }"), "RangeError");

;__ce.end(undefined);
