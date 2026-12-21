/*---
description: lumen shared_property_probes_keep_each_live_engine_realm
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
String.prototype.marker = function() { return 'first'; };
function read(value) { let result; for (let i = 0; i < 20; i++) result = value.marker(); return result; }
read('word');
;
checkEval(read('first'), "first");
checkEval(read('first'), "first");
checkEval(read('first'), "first");
checkEval(read('survives'), "first");
String.prototype.marker = function() { return 'changed'; }; checkEval(read('changed'), "changed");
});

testCase(1, function () {
String.prototype.marker = function() { return 'second'; };
function read(value) { let result; for (let i = 0; i < 20; i++) result = value.marker(); return result; }
read('word');
;
checkEval(read('second'), "second");
checkEval(read('second'), "second");
checkEval(read('second'), "second");
});

;__ce.end(undefined);
