/*---
description: jillclimb parser::strictness_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\"use\\x20strict\"; \"\\9\";"), "9");

;__ce.end(undefined);
