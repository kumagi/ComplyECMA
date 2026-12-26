/*---
description: lebjs builtins/Array/Array.prototype.keys.js
info: source=lebjs license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// length
Test.expect(0, Array.prototype.keys.length);

// basic functionality
{
    const a = ["a", "b", "c"];
    const it = a.keys();
    Test.expectEqual({ value: 0, done: false }, it.next());
    Test.expectEqual({ value: 1, done: false }, it.next());
    Test.expectEqual({ value: 2, done: false }, it.next());
    Test.expectEqual({ value: undefined, done: true }, it.next());
    Test.expectEqual({ value: undefined, done: true }, it.next());
    Test.expectEqual({ value: undefined, done: true }, it.next());
}

// works when applied to non-object
[true, false, 9, 2, Symbol()].forEach(primitive => {
    const it = [].keys.call(primitive);
    Test.expectEqual({ value: undefined, done: true }, it.next());
    Test.expectEqual({ value: undefined, done: true }, it.next());
    Test.expectEqual({ value: undefined, done: true }, it.next());
});

// item added to array before exhaustion is accessible
{
    const a = ["a", "b"];
    const it = a.keys();
    Test.expectEqual({ value: 0, done: false }, it.next());
    Test.expectEqual({ value: 1, done: false }, it.next());
    a.push("c");
    Test.expectEqual({ value: 2, done: false }, it.next());
    Test.expectEqual({ value: undefined, done: true }, it.next());
    Test.expectEqual({ value: undefined, done: true }, it.next());
}

// item added to array after exhaustion is inaccessible
{
    const a = ["a", "b"];
    const it = a.keys();
    Test.expectEqual({ value: 0, done: false }, it.next());
    Test.expectEqual({ value: 1, done: false }, it.next());
    Test.expectEqual({ value: undefined, done: true }, it.next());
    a.push("c");
    Test.expectEqual({ value: undefined, done: true }, it.next());
}
;__ce.end(undefined);
