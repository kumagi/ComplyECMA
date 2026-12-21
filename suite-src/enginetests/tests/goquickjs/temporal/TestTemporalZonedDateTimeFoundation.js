/*---
description: go-quickjs TestTemporalZonedDateTimeFoundation
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.ZonedDateTime(0n, "UTC").toString()
;
checkEval(new Temporal.ZonedDateTime(0n, "+01:30").toString(), "1970-01-01T01:30:00+01:30[+01:30]");
checkEval(new Temporal.ZonedDateTime(0n, "America/New_York").toString(), "1969-12-31T19:00:00-05:00[America/New_York]");
checkEval(new Temporal.ZonedDateTime(1n, "UTC", "gregory").toString(), "1970-01-01T00:00:00.000000001+00:00[UTC][u-ca=gregory]");
checkEval(new Temporal.ZonedDateTime(-1n, "UTC").epochMilliseconds, "-1");
checkEval(new Temporal.ZonedDateTime(-1n, "UTC").epochNanoseconds.toString(), "-1");
checkEval(Temporal.Instant.from(new Temporal.ZonedDateTime(123n, "UTC")).epochNanoseconds.toString(), "123");
checkEval(Temporal.Instant.compare(new Temporal.ZonedDateTime(123n, "UTC"), new Temporal.Instant(124n)), "-1");
checkEval(new Temporal.Instant(123n).equals(new Temporal.ZonedDateTime(123n, "UTC")), "true");
checkEval((() => { let z = Temporal.ZonedDateTime.from("2000-02-29T12:34:56.123456789Z[UTC]"); return [z.year, z.month, z.monthCode, z.day, z.hour, z.minute, z.second, z.millisecond, z.microsecond, z.nanosecond].join(",") })(), "2000,2,M02,29,12,34,56,123,456,789");
checkEval((() => { let z = Temporal.ZonedDateTime.from("2000-02-29T12:34:56Z[UTC]"); return [z.dayOfWeek, z.dayOfYear, z.weekOfYear, z.yearOfWeek, z.daysInWeek, z.daysInMonth, z.daysInYear, z.monthsInYear, z.inLeapYear].join(",") })(), "2,60,9,2000,7,29,366,12,true");
checkEval((() => { let z = Temporal.ZonedDateTime.from("2000-02-29T12:34:56.123456789Z[UTC]"); return [z.offset, z.offsetNanoseconds, z.toInstant(), z.toPlainDate(), z.toPlainTime(), z.toPlainDateTime()].join("|") })(), "+00:00|0|2000-02-29T12:34:56.123456789Z|2000-02-29|12:34:56.123456789|2000-02-29T12:34:56.123456789");
checkEval(Temporal.ZonedDateTime.from("2024-03-10T12:00-04:00[America/New_York]").hoursInDay, "23");
checkEval(Temporal.ZonedDateTime.from("2024-11-03T12:00-05:00[America/New_York]").hoursInDay, "25");
checkEval(Temporal.ZonedDateTime.from("2024-03-10T12:00-04:00[America/New_York]").startOfDay().toString(), "2024-03-10T00:00:00-05:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2000-02-29T12:00Z[UTC]").withTimeZone("-08:00").toString(), "2000-02-29T04:00:00-08:00[-08:00]");
checkEval((() => { let z = Temporal.ZonedDateTime.from("2000-02-29T12:00Z[UTC]").withCalendar("gregory"); return [z.calendarId, z.year, z.era, z.eraYear].join(",") })(), "gregory,2000,ce,2000");
checkEval(Temporal.ZonedDateTime.from({year: 2021, month: 2, day: 31, hour: 25, minute: 70, timeZone: "UTC"}).toString(), "2021-02-28T23:59:00+00:00[UTC]");
checkEval(Temporal.ZonedDateTime.from({year: 2021, monthCode: "M11", day: 7, hour: 1, minute: 30, offset: "-05:00", timeZone: "America/New_York"}).toString(), "2021-11-07T01:30:00-05:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from({year: 2021, month: 3, day: 14, hour: 2, minute: 30, timeZone: "America/New_York"}, {disambiguation: "earlier"}).toString(), "2021-03-14T01:30:00-05:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2020-03-08T01:00-04:00[UTC]", {offset: "use"}).toInstant().toString(), "2020-03-08T05:00:00Z");
checkEval(Temporal.ZonedDateTime.from({year: 2000, month: 5, day: 2, timeZone: new Temporal.ZonedDateTime(0n, "UTC")}).timeZoneId, "UTC");
checkEval(Temporal.ZonedDateTime.compare("1970-01-01T00:00Z[UTC]", "1969-12-31T19:00-05:00[America/New_York]"), "0");
checkEval(Temporal.ZonedDateTime.from("2024-03-09T12:00-05:00[America/New_York]").add({ days: 1 }).toString(), "2024-03-10T12:00:00-04:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2024-03-09T12:00-05:00[America/New_York]").add({ hours: 24 }).toString(), "2024-03-10T13:00:00-04:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2021-11-07T01:30-05:00[America/New_York]").add({ nanoseconds: 1 }).toString(), "2021-11-07T01:30:00.000000001-05:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2024-03-10T12:00-04:00[America/New_York]").subtract({ days: 1 }).toString(), "2024-03-09T12:00:00-05:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2021-11-07T12:00-05:00[America/New_York]").withPlainTime("01:30").toString(), "2021-11-07T01:30:00-04:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2024-03-10T12:00-04:00[America/New_York]").withPlainTime().toString(), "2024-03-10T00:00:00-05:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2021-01-31T12:34:56Z[UTC]").with({ month: 2 }).toString(), "2021-02-28T12:34:56+00:00[UTC]");
checkEval((() => { const z = Temporal.ZonedDateTime.from("2021-01-31T12:34:56Z[UTC]"); z.with({ month: 2 }); return z.toString(); })(), "2021-01-31T12:34:56+00:00[UTC]");
checkEval(new Temporal.ZonedDateTime(0n, "America/New_York").getTimeZoneTransition("next").toString(), "1970-04-26T03:00:00-04:00[America/New_York]");
checkEval(new Temporal.ZonedDateTime(0n, "America/New_York").getTimeZoneTransition({ direction: "previous" }).toString(), "1969-10-26T01:00:00-05:00[America/New_York]");
checkEval(new Temporal.ZonedDateTime(9961200000000001n, "America/New_York").getTimeZoneTransition("previous").toString(), "1970-04-26T03:00:00-04:00[America/New_York]");
checkEval(new Temporal.ZonedDateTime(0n, "+01:30").getTimeZoneTransition("next"), "null");
checkEval(Temporal.ZonedDateTime.from("2024-03-10T12:00-04:00[America/New_York]").round({smallestUnit: "day"}).toString(), "2024-03-10T00:00:00-05:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2024-11-03T12:00-05:00[America/New_York]").round({smallestUnit: "day"}).toString(), "2024-11-04T00:00:00-05:00[America/New_York]");
checkEval(Temporal.ZonedDateTime.from("2021-11-07T01:29:45-05:00[America/New_York]").round({smallestUnit: "hour"}).toString(), "2021-11-07T01:00:00-05:00[America/New_York]");
checkEval(new Temporal.ZonedDateTime(3661987654321n, "UTC").toString({calendarName: "critical", offset: "never", timeZoneName: "critical", smallestUnit: "millisecond"}), "1970-01-01T01:01:01.987[!UTC][!u-ca=iso8601]");
checkEval(Temporal.ZonedDateTime.from("2024-03-09T12:00-05:00[America/New_York]").until("2024-03-10T12:00-04:00[America/New_York]").toString(), "PT23H");
checkEval(Temporal.ZonedDateTime.from("2024-03-09T12:00-05:00[America/New_York]").until("2024-03-10T12:00-04:00[America/New_York]", {largestUnit: "day"}).toString(), "P1D");
checkEval(Temporal.ZonedDateTime.from("2024-03-10T12:00-04:00[America/New_York]").since("2024-03-09T12:00-05:00[America/New_York]", {largestUnit: "day"}).toString(), "P1D");
checkEval(Temporal.ZonedDateTime.from("2020-01-01T00:00+05:30[Asia/Calcutta]").equals("2020-01-01T00:00+05:30[Asia/Kolkata]"), "true");
checkEval(Temporal.ZonedDateTime.from("2020-01-01T00:00Z[Etc/GMT]").equals("2020-01-01T00:00Z[UTC]"), "true");
checkEval(Temporal.ZonedDateTime.from("2020-01-01T00:00+05:30[Asia/Calcutta]").until("2021-09-01T00:00+05:30[Asia/Kolkata]", {largestUnit: "day"}).toString(), "P609D");
checkEval(new Temporal.ZonedDateTime(0n, "+01:00").toLocaleString("en").includes("GMT+1"), "true");
checkEval(new Temporal.ZonedDateTime(0n, "UTC").toLocaleString("en").includes("UTC"), "true");
checkEval(Temporal.ZonedDateTime.from("2025-11-02T01:00-08:00[America/Vancouver]").until("2025-11-02T01:01-07:00[America/Vancouver]", {largestUnit: "year"}).toString(), "-PT59M");
checkEval(Temporal.ZonedDateTime.from("2000-04-04T02:30-07:00[America/Vancouver]").until("2000-04-01T14:15-08:00[America/Vancouver]", {smallestUnit: "day", roundingMode: "ceil"}).toString(), "-P2D");
checkEval(Temporal.ZonedDateTime.from("2010-03-04T23:10+08:00[Antarctica/Casey]").round({smallestUnit: "day", roundingMode: "floor"}).toString(), "2010-03-04T00:00:00+11:00[Antarctica/Casey]");
checkEval(Temporal.ZonedDateTime.from("2010-03-04T23:10+08:00[Antarctica/Casey]").round({smallestUnit: "day", roundingMode: "ceil"}).toString(), "2010-03-05T00:00:00+11:00[Antarctica/Casey]");
try {
			new Temporal.ZonedDateTime(0n, "UTC", "hebrew").toLocaleString("en-u-ca-gregory");
		} catch (error) { error.name }
;
try { Temporal.ZonedDateTime.from({year: 2021, monthCode: "M12", month: 11, day: 7, timeZone: "UTC"}) } catch (e) { e.name }
;
try { Temporal.ZonedDateTime.from({year: 2021, month: 3, day: 8, hour: 1, offset: "-04:00", timeZone: "UTC"}) } catch (e) { e.name }
;
try { Temporal.ZonedDateTime.from({year: 2021, month: 2, day: 29, timeZone: "UTC"}, {overflow: "reject"}) } catch (e) { e.name }
;
try { Temporal.ZonedDateTime.from("2021-01-31T12:00Z[UTC]").add({months: 1}, {overflow: "reject"}) } catch (e) { e.name }
;
try { new Temporal.ZonedDateTime(0n, "UTC", "İSO8601") } catch (e) { e.name }
;
try { new Temporal.ZonedDateTime(0n, "UTC", "1997-12-04[u-ca=iso8601]") } catch (e) { e.name }
;
checkEval((0, eval)("try {\n\t\tnew Temporal.ZonedDateTime(0n, \"UTC\").with({calendar: \"iso8601\"});\n\t} catch (e) { e.name }"), "TypeError");

;__ce.end(undefined);
