/*---
description: ssrlive/javascript functions::test_bind_length_ignores_inherited_length
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function bar() {}
            Object.setPrototypeOf(bar, { length: 42 });
            delete bar.length;
            checkEval(Function.prototype.bind.call(bar, null, 1).length === 0, "true");
        

;__ce.end(undefined);
