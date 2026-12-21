/*---
description: lumen bytecode::iterator_entry::tests::both_dispatches_observe_captured_next_and_skip_array_yields
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("\n            function make(seed){return function(){return {value:seed,done:false};};}\n            var first=make(7),second=make(11);\n            var iterator={next:first};\n            var thrown=function(){throw 19;},bad=function(){return 1;};\n        "), "undefined");

;__ce.end(undefined);
