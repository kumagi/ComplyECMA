/*---
description: jint TemporalNowTests::ExposesExactlyTheMembersTheProposalDefines
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Object.getOwnPropertyNames(Temporal.Now).sort().join(), "instant,plainDateISO,plainDateTimeISO,plainTimeISO,timeZoneId,zonedDateTimeISO");

;__ce.end(undefined);
