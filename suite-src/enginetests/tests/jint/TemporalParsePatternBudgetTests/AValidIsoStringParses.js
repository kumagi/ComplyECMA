/*---
description: jint TemporalParsePatternBudgetTests::AValidIsoStringParses
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Temporal.PlainDate.from('2024-01-15T10:30:00').toString(), "2024-01-15");
});

testCase(1, function () {
checkEval(Temporal.PlainDate.from('2024-01-15').toString(), "2024-01-15");
});

testCase(2, function () {
checkEval(Temporal.PlainTime.from('10:30:00').toString(), "10:30:00");
});

testCase(3, function () {
checkEval(Temporal.PlainTime.from('10:30:00.123456789').toString(), "10:30:00.123456789");
});

testCase(4, function () {
checkEval(Temporal.Instant.from('2024-01-15T10:30:00Z').toString(), "2024-01-15T10:30:00Z");
});

testCase(5, function () {
checkEval(Temporal.Duration.from('P1Y2M3DT4H5M6S').toString(), "P1Y2M3DT4H5M6S");
});

;__ce.end(undefined);
