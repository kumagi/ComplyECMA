/*---
description: yantra es5/Function/ts2.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var AssignmentKind = null;
var ts = {};
(function (a) {
    a.a = 1;
})(AssignmentKind = ts.AssignmentKind || (ts.AssignmentKind = {}));
assert.strictEqual(AssignmentKind.a, 1);
;__ce.end(undefined);
