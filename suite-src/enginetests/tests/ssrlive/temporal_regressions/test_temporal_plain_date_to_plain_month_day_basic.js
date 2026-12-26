/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_to_plain_month_day_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainDate(1976, 11, 18)
            .toPlainMonthDay()
            .toString(), "11-18");
    

;__ce.end(undefined);
