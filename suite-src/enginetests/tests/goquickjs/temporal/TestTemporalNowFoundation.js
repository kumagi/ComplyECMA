/*---
description: go-quickjs TestTemporalNowFoundation
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([
        Object.prototype.toString.call(Temporal.Now),
        Temporal.Now.instant() instanceof Temporal.Instant,
        Temporal.Now.plainDateISO() instanceof Temporal.PlainDate,
        Temporal.Now.plainDateTimeISO() instanceof Temporal.PlainDateTime,
        Temporal.Now.plainTimeISO() instanceof Temporal.PlainTime,
        Temporal.Now.zonedDateTimeISO("UTC") instanceof Temporal.ZonedDateTime,
        typeof Temporal.Now.timeZoneId()
    ].join(","), "[object Temporal.Now],true,true,true,true,true,string");

;__ce.end(undefined);
