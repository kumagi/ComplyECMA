/*---
description: libjs exception-in-catch-block.js
info: source=libjs license=BSD-2-Clause rev=
includes: [host.js, libjs.js]
flags: [noStrict]
---*/
test("Issue #3437, exception thrown in catch {} block", () => {
    var tryHasBeenExecuted = false;
    var catchHasBeenExecuted = false;
    var finallyHasBeenExecuted = false;
    expect(() => {
        try {
            tryHasBeenExecuted = true;
            foo();
            // execution must not reach this step
            expect().fail();
        } catch (e) {
            catchHasBeenExecuted = true;
            bar();
            // ...also not this step
            expect().fail();
        } finally {
            finallyHasBeenExecuted = true;
        }
        // ...or this step
        expect().fail();
    }).toThrow(ReferenceError, "'bar' is not defined");
    expect(tryHasBeenExecuted).toBeTrue();
    expect(catchHasBeenExecuted).toBeTrue();
    expect(finallyHasBeenExecuted).toBeTrue();
});

;__ce.end(undefined);
