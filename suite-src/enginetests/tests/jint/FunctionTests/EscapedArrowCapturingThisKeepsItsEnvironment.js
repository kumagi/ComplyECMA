/*---
description: jint FunctionTests::EscapedArrowCapturingThisKeepsItsEnvironment
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(a) { var g = function() { return 1; }; var h = () => this; return h; }
var h1 = f.call({ name: 'o1' }, 1);
var h2 = f.call({ name: 'o2' }, 2);
[h1().name, h2().name].join(',');
;
function F(a) { var g = function() { return 1; }; var h = () => new.target; return h; }
var h1 = F(1);
new F(2);
checkEval('' + h1(), "undefined");

;__ce.end(undefined);
