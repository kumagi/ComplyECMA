/*---
description: ssrlive/javascript temporal_regressions::test_temporal_duration_abs_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.Duration(-1, -2, -3, -4, -5, -6, -7, -8, -9, -10)
            .abs()
            .toString(), "P1Y2M3W4DT5H6M7.00800901S");
    

;__ce.end(undefined);
