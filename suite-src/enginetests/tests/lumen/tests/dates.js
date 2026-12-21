/*---
description: lumen tests::dates
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Date(0).toISOString()
;
checkEval(new Date(Date.UTC(2020, 0, 15)).getUTCFullYear(), "2020");
checkEval(new Date(Date.UTC(2020, 5, 15)).getUTCMonth(), "5");
checkEval(Date.parse('2021-06-15T12:30:00.000Z'), "1623760200000");
checkEval(new Date('2000-01-01T00:00:00Z').getTime(), "946684800000");
var d = new Date(0); d.setUTCFullYear(1999); checkEval(d.getUTCFullYear(), "1999");
checkEval(new Date(NaN).toString(), "Invalid Date");
checkEval(JSON.stringify({t: new Date(0)}), "{\"t\":\"1970-01-01T00:00:00.000Z\"}");
checkEval(typeof Date.now(), "number");
checkEval(new Date(Date.UTC(2023,11,25)).getUTCDay(), "1");

;__ce.end(undefined);
