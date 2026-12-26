/*---
description: ssrlive/javascript destructuring_tests::destructuring_with_nullish_fallback_works
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            let duration;
            let { seconds = 0, milliseconds = 0 } = duration ?? {};
            checkEval(seconds, "0");
        

;__ce.end(undefined);
