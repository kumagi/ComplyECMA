/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_month_day_with_updates_fields
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainMonthDay(5, 2)
            .with({ monthCode: "M06", day: 3 })
            .toString(), "06-03");
    

;__ce.end(undefined);
