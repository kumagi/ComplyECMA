/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_month_day_to_plain_date_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainMonthDay.from("01-22")
            .toPlainDate({ year: 2002 })
            .toString(), "2002-01-22");
    

;__ce.end(undefined);
