/*---
description: ssrlive/javascript functions::test_bound_constructor_preserves_explicit_wrapper_returns
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function makeBool() {
                return new Boolean(arguments.length === 1 && arguments[0] === true);
            }
            let Bound = makeBool.bind(null, true);
            let out = new Bound();
            checkEval(Object.getPrototypeOf(out) === Boolean.prototype &&
            out.valueOf() === true, "true");
        

;__ce.end(undefined);
