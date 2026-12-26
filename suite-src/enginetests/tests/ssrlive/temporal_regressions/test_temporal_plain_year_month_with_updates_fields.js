/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_year_month_with_updates_fields
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainYearMonth(2000, 5)
            .with({ year: 2001, month: 6 })
            .toString(), "2001-06");
    

;__ce.end(undefined);
