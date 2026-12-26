/*---
description: jint TemporalRemovedMembersTests::StillAnswersThroughTheSurvivingMembers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const zdt = Temporal.Instant.fromEpochMilliseconds(1000).toZonedDateTimeISO('UTC');
const pdt = new Temporal.PlainDateTime(2026, 8, 14, 12, 30, 45);
checkEval([
    pdt.withPlainTime(new Temporal.PlainTime(1, 2, 3)).toString(),
    zdt.epochMilliseconds,
    zdt.epochNanoseconds,
    zdt.toPlainDate().toString(),
    zdt.toPlainDateTime().toString(),
    zdt.toPlainTime().toString(),
].join(), "2026-08-14T01:02:03,1000,1000000000,1970-01-01,1970-01-01T00:00:01,00:00:01");

;__ce.end(undefined);
