/*---
description: lumen tests::string_replace_all_spec_order
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try{'aaa'.replaceAll(/a/,'b');'no'}catch(e){e.constructor.name}
;
checkEval('a1b1c'.replaceAll(/1/g,'X'), "aXbXc");
checkEval('a1b1c'.replaceAll(1,'X'), "aXbXc");
checkEval('a.b.c'.replaceAll('.','-'), "a-b-c");

;__ce.end(undefined);
