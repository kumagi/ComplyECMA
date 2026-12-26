/*---
description: jint StringTests::SliceOfSliceMatchesMaterializedExpectation
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

var seed = 'aB3$xQ9pLm0_kEwZ';
var s = seed;
while (s.length < 131072) s += s;         // 131072 chars

// slice-of-slice (view then slice), substring-of-slice, substr-of-slice
var v1 = s.slice(0, 100000);              // large -> view
var a = v1.slice(1000, 60000);            // rebased slice-of-slice
var b = v1.substring(2000, 50000);        // rebased substring-of-slice
var c = v1.substr(3000, 40000);           // rebased substr-of-slice

// materialized expectations from the original backing string
var ea = JSON.parse(JSON.stringify(s.slice(1000, 60000)));
var eb = JSON.parse(JSON.stringify(s.substring(2000, 50000)));
var ec = JSON.parse(JSON.stringify(s.substr(3000, 40000)));

var ok =
    a.length === ea.length && a === ea &&
    b.length === eb.length && b === eb &&
    c.length === ec.length && c === ec &&
    // boundary spot checks so a shared bug can't pass silently
    a.charAt(0) === s.charAt(1000) &&
    a.charAt(a.length - 1) === s.charAt(59999) &&
    b.charAt(0) === s.charAt(2000);

// slice of an ALREADY-materialized view must also stay correct (treated as flat)
var v2 = s.slice(0, 100000);
var forced = v2 + '';                      // materialize v2's backing substring
var d = v2.slice(500, 70000);
var ed = JSON.parse(JSON.stringify(s.slice(500, 70000)));

checkEval(ok && d.length === ed.length && d === ed ? 'ok' : 'fail', "ok");


;__ce.end(undefined);
