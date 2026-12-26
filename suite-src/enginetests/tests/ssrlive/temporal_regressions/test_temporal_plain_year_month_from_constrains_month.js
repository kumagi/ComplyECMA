/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_year_month_from_constrains_month
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainYearMonth.from({ year: 2021, month: 13 }, { overflow: "constrain" })
            .toString(), "2021-12");
    

;__ce.end(undefined);
