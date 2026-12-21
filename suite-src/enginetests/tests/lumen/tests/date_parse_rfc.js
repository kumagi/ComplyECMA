/*---
description: lumen tests::date_parse_rfc
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Date.parse('Thu, 01 Jan 1970 00:00:00 GMT')
;
checkEval(Date.parse('Thu Jan 01 1970 00:00:00 GMT+0000'), "0");
var d=new Date(Date.UTC(1993,6,28,14,39,7)); checkEval(Date.parse(d.toUTCString())===d.getTime()-d.getMilliseconds(), "true");
checkEval(Date.parse('Mon, 25 Dec 1995 13:30:00 GMT'), "819898200000");
checkEval(Date.parse('2020-01-01T00:00:00Z'), "1577836800000");
checkEval(isNaN(Date.parse('garbage')), "true");

;__ce.end(undefined);
