/*---
description: ssrlive/javascript optional_chaining::test_optional_call_preserves_this_variants
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            const a = {
                b() { return this._b; },
                _b: { c: 42 }
            };
            checkEval([
                a?.b().c,
                (a?.b)().c,
                a.b?.().c,
                (a.b)?.().c,
                a?.b?.().c,
                (a?.b)?.().c
            ].join(','), "42,42,42,42,42,42");
        

;__ce.end(undefined);
