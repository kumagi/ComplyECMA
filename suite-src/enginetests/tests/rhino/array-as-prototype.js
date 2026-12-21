/*---
description: rhino array-as-prototype.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
// Check that the `length` property of an array, which is special in
// various ways is handled correctly on when array is the prototype of
// something else with a length.
var WithArrayPrototype = function(array) {
    this.length = array.length;
    return this;
}

var wap = WithArrayPrototype.prototype = [];

var test = new WithArrayPrototype(['abc']);

assertEquals(0, wap.length);
assertEquals(1, test.length);

'success';

;__ce.end(undefined);
