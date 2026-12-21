/*---
description: lumen tests::function_to_string_source_text
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
({ ['a'](){ } }).a.toString()
;
(function  foo ( a,b ) { return a; }).toString()
;
((x)=>x+ 1).toString()
;
({ get  p() { return 1; } });
                    checkEval(Object.getOwnPropertyDescriptor({ get  p() { return 1; } }, 'p').get.toString(), "get  p() { return 1; }");
(class A { constructor() {} m() {} }).toString()
;
Math.max.toString()
;
(function f(){}).bind(null).toString()
;
checkEval(Function('a', 'return a').toString(), "function anonymous(a\n) {\nreturn a\n}");

;__ce.end(undefined);
