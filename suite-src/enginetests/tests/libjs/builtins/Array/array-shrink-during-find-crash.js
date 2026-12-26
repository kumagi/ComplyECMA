/*---
description: libjs builtins/Array/array-shrink-during-find-crash.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("Issue #1992, shrinking array during find() iteration", () => {
    var a, callbackCalled;

    callbackCalled = 0;
    a = [1, 2, 3, 4, 5];
    a.find(() => {
        callbackCalled++;
        a.pop();
    });
    expect(callbackCalled).toBe(5);

    callbackCalled = 0;
    a = [1, 2, 3, 4, 5];
    a.findIndex(() => {
        callbackCalled++;
        a.pop();
    });
    expect(callbackCalled).toBe(5);
});

;__ce.end(undefined);
