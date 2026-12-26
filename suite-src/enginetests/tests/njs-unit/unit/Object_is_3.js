/*---
description: njs unit::Object_is_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
checkEval((new Date({toString:()=>'2011'})).getTime(), "1293840000000");
});

testCase(2, function () {
checkEval((new Date({valueOf: ()=>86400, toString:()=>'2011'})).getTime(), "86400");
});

testCase(3, function () {
var d = new Date(1308895200000); checkEval(d.getTime(), "1308895200000");
});

testCase(7, function () {
var d = new Date(2011, 5, 24, 18, 45); checkEval(d.toDateString(), "Fri Jun 24 2011");
});

testCase(8, function () {
checkEval(new Date(NaN).toDateString(), "Invalid Date");
});

testCase(12, function () {
var d = new Date(1999, 9, 10, 10, 10, 10, 10);var local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);checkEval(local.toISOString(), "1999-10-10T10:10:10.010Z");
});

testCase(13, function () {
checkEval(['-010000-01-01T00:00:00.000Z','+010000-01-01T00:00:00.000Z','0002-01-01T00:00:00.000Z','0123-01-01T00:00:00.000Z',].every((iso)=> (new Date(iso)).toISOString() === iso), "true");
});

testCase(14, function () {
checkEval(new Date('0020-01-01T00:00:00Z').toUTCString(), "Wed, 01 Jan 0020 00:00:00 GMT");
});

;__ce.end(undefined);
