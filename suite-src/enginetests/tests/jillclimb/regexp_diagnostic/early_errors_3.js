/*---
description: jillclimb regexp_diagnostic::early_errors_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/\1/.test("\x01") && /\k<x>/.test("k<x>")
  && /\1(a)/u.test("a") && /\k<same>(?<same>x)/v.test("x"), "true");


;__ce.end(undefined);
