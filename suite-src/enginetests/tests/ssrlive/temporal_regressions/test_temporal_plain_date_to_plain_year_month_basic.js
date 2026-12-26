/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_to_plain_year_month_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainDate(1970, 12, 24)
            .toPlainYearMonth()
            .toString(), "1970-12");
    

;__ce.end(undefined);
