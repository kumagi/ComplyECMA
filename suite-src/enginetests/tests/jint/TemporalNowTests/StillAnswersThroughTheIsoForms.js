/*---
description: jint TemporalNowTests::StillAnswersThroughTheIsoForms
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([
    Temporal.Now.instant() instanceof Temporal.Instant,
    Temporal.Now.plainDateISO() instanceof Temporal.PlainDate,
    Temporal.Now.plainDateTimeISO() instanceof Temporal.PlainDateTime,
    Temporal.Now.plainTimeISO() instanceof Temporal.PlainTime,
    Temporal.Now.zonedDateTimeISO() instanceof Temporal.ZonedDateTime,
    typeof Temporal.Now.timeZoneId() === 'string',
    Temporal.Now.plainDateISO().calendarId === 'iso8601',
].join(), "true,true,true,true,true,true,true");

;__ce.end(undefined);
