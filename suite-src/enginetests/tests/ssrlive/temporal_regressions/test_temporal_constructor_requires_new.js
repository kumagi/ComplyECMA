/*---
description: ssrlive/javascript temporal_regressions::test_temporal_constructor_requires_new
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let ok = false;
        try {
          Temporal.Instant(0n);
        } catch (err) {
          ok = err instanceof TypeError;
        }
        checkEval(ok, "true");
    

;__ce.end(undefined);
