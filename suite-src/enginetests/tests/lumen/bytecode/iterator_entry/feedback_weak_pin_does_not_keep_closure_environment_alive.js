/*---
description: lumen bytecode::iterator_entry::tests::feedback_weak_pin_does_not_keep_closure_environment_alive
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("\n            function make(seed){return function(){return {value:seed,done:false};};}\n            var first=make(7),second=make(11);\n            var iterator={next:first};\n            var thrown=function(){throw 19;},bad=function(){return 1;};\n        "), "undefined");
});

testCase(1, function () {
first=null;second=null;iterator=null;checkEval($262.gc(), "undefined");
});

;__ce.end(undefined);
