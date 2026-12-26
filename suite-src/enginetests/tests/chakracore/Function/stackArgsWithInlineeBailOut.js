/*---
description: chakracore Function/stackArgsWithInlineeBailOut.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
var gi = 3;
var bigArray = new Array(50);
bigArray.fill(42);
function foo() {
return arguments[gi];
}
function bar() {
bigArray.every(function (x) {
foo();
});
}
for (var i = 0; i < 3; ++i) {
bar();
}
WScript.Echo('pass');

;__ce.end(undefined);
