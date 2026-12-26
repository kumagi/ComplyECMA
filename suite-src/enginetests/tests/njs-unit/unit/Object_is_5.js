/*---
description: njs unit::Object_is_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Date.UTC(Infinity, 0), "NaN");
});

testCase(1, function () {
checkEval(Date.UTC(1970), "0");
});

testCase(2, function () {
checkEval(Date.UTC(1968, 24), "0");
});

testCase(3, function () {
checkEval([-1,0,1,99,100].map(yr => Date.UTC(yr)), "-62198755200000,-2208988800000,-2177452800000,915148800000,-59011459200000");
});

testCase(4, function () {
checkEval(Date.UTC(1970.9, 0.9, 1.9, 0.9, 0.9, 0.9, 0.9), "0");
});

testCase(5, function () {
checkEval(Date.UTC(-1970.9, -0.9, -0.9, -0.9, -0.9, -0.9, -0.9), "-124334438400000");
});

testCase(6, function () {
checkEval(Date.UTC(275760, 8, 13, 0, 0, 0, 0), "8640000000000000");
});

testCase(7, function () {
checkEval(Date.UTC(275760, 8, 13, 0, 0, 0, 1), "NaN");
});

testCase(8, function () {
checkEval(Date.UTC(-271821, 3, 20, 0, 0, 0, 0), "-8640000000000000");
});

testCase(9, function () {
checkEval(Date.UTC(-271821, 3, 20, 0, 0, 0, -1), "NaN");
});

testCase(10, function () {
checkEval(Date.UTC(1970, 0), "0");
});

testCase(11, function () {
checkEval(Date.UTC(1970, 0, 0), "-86400000");
});

testCase(12, function () {
checkEval(Date.parse(), "NaN");
});

testCase(13, function () {
checkEval(Date.parse('2011'), "1293840000000");
});

testCase(14, function () {
checkEval(Date.parse('+002011'), "1293840000000");
});

;__ce.end(undefined);
