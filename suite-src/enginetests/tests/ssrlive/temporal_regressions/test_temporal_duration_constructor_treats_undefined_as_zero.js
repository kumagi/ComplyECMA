/*---
description: ssrlive/javascript temporal_regressions::test_temporal_duration_constructor_treats_undefined_as_zero
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.Duration(1, 1, 1, undefined).toString(), "P1Y1M1W");
    

;__ce.end(undefined);
