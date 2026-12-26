/*---
description: ssrlive/javascript temporal_regressions::test_temporal_duration_sign_with_and_total_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const duration = Temporal.Duration.from({ years: 5, days: 1 });
        checkEval([
          duration.sign,
          duration.with({ years: -1, days: 0, minutes: -1 }).toString(),
          new Temporal.Duration(0, 0, 0, 0, 1).total("minutes"),
        ].join(","), "1,-P1YT1M,60");
    

;__ce.end(undefined);
