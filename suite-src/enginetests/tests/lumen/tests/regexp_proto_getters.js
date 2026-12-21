/*---
description: lumen tests::regexp_proto_getters
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
/abc/gi.source
;
checkEval(/abc/gi.flags, "gi");
checkEval(/abc/g.global, "true");
checkEval(/abc/.global, "false");
RegExp.prototype.source
;
checkEval(RegExp.prototype.flags, "");
typeof Object.getOwnPropertyDescriptor(RegExp.prototype,'flags').get
;
typeof Object.getOwnPropertyDescriptor(RegExp.prototype,'source').get
;
checkEval(/x/.hasOwnProperty('source'), "false");
checkEval(/x/g.lastIndex, "0");
checkEval(/abc/d.hasIndices, "true");
});

testCase(1, function () {
checkThrows("TypeError", function () {
Object.getOwnPropertyDescriptor(RegExp.prototype,'global').get.call({})
});
});

;__ce.end(undefined);
