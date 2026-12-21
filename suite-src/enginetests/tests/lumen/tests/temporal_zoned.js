/*---
description: lumen tests::temporal_zoned
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof Temporal.ZonedDateTime
;
checkEval(new Temporal.ZonedDateTime(0n, 'UTC').year, "1970");
checkEval(new Temporal.ZonedDateTime(0n, 'UTC').epochNanoseconds, "0");
checkEval(new Temporal.ZonedDateTime(0n, 'UTC').toPlainDate().toString(), "1970-01-01");
checkEval(new Temporal.ZonedDateTime(0n, '+05:00').hour, "5");
checkEval(new Temporal.ZonedDateTime(0n, 'UTC').offset, "+00:00");
checkEval(new Temporal.ZonedDateTime(3600000000000n,'UTC').toInstant().epochMilliseconds, "3600000");

;__ce.end(undefined);
