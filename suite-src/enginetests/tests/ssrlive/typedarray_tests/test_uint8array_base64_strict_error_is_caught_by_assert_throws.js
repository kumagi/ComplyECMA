/*---
description: ssrlive/javascript typedarray_tests::test_uint8array_base64_strict_error_is_caught_by_assert_throws
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Test262Error(message) {
            this.message = message;
        }
        const assert = {
            throws(expectedErrorConstructor, func) {
                try {
                    func();
                } catch (thrown) {
                    if (thrown.constructor !== expectedErrorConstructor) {
                        throw new Test262Error("Unexpected error constructor");
                    }
                    return;
                }
                throw new Test262Error("Expected an error to be thrown");
            }
        };
        assert.throws(SyntaxError, function() {
            Uint8Array.fromBase64("ZXhhZg", { lastChunkHandling: "strict" });
        });
        checkEval("OK", "OK");
    

;__ce.end(undefined);
