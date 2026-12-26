/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_month_day_from_uses_year_for_overflow_only
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainMonthDay.from({ year: 2021, monthCode: "M02", day: 29 })
            .toString(), "02-28");
    

;__ce.end(undefined);
