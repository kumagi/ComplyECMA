/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_month_day_from_out_of_range_year_only_affects_overflow
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainMonthDay.from({ year: -999999, monthCode: "M02", day: 29 })
            .toString(), "02-28");
    

;__ce.end(undefined);
