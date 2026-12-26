/*---
description: ssrlive/javascript builtin_functions::test_array_accessor_reentry_and_sealed_descriptor_state
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const array = [0, 1, 2, "last"];
            Object.defineProperty(array, "0", {
              get() {
                array.length = 3;
                return 0;
              },
              configurable: true
            });
            const every = array.every((value, index) => index !== 3);

            const sealed = [0, 1];
            Object.seal(sealed);
            checkEval(every &&
              Object.isSealed(sealed) &&
              Object.getOwnPropertyDescriptor(sealed, "length").configurable === false, "true");
        

;__ce.end(undefined);
