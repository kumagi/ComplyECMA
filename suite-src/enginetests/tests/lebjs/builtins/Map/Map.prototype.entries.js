/*---
description: lebjs builtins/Map/Map.prototype.entries.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// length
Test.expect(0, Map.prototype.entries.length);

// basic functionality
const original = [
	["a", 0],
	["b", 1],
	["c", 2],
];
const a = new Map(original);
const it = a.entries();
Test.expectEqual({ value: ["a", 0], done: false }, it.next());
Test.expectEqual({ value: ["b", 1], done: false }, it.next());
Test.expectEqual({ value: ["c", 2], done: false }, it.next());
Test.expectEqual({ value: undefined, done: true }, it.next());
Test.expectEqual({ value: undefined, done: true }, it.next());
Test.expectEqual({ value: undefined, done: true }, it.next());
;__ce.end(undefined);
