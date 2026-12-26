/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_with_constrains_month
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainDate(1976, 11, 18)
            .with({ month: 13 })
            .toString(), "1976-12-18");
    

;__ce.end(undefined);
