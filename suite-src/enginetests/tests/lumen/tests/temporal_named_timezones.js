/*---
description: lumen tests::temporal_named_timezones
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Temporal.ZonedDateTime(0n,'Asia/Kolkata').toPlainTime().toString()
;
checkEval(new Temporal.ZonedDateTime(0n,'Asia/Tokyo').hour, "9");
checkEval(new Temporal.ZonedDateTime(946684800000000000n,'Asia/Katmandu').minute, "45");
checkEval(Temporal.ZonedDateTime.from('2021-07-01T12:00-04:00[America/New_York]').offset, "-04:00");
checkEval(Temporal.ZonedDateTime.from('2021-01-01T12:00-05:00[America/New_York]').offset, "-05:00");
checkEval(new Temporal.ZonedDateTime(0n,'Africa/Abidjan').offset, "+00:00");

;__ce.end(undefined);
