/*---
description: ssrlive/javascript optional_chaining::test_optional_chaining_short_circuit_longcase
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const a = undefined;
            let x = 1;

            a?.[++x]; // short-circuiting.
            a?.b.c(++x).d; // long short-circuiting.

            undefined?.[++x]; // short-circuiting.
            undefined?.b.c(++x).d; // long short-circuiting.

            checkEval(x, "1");
        

;__ce.end(undefined);
