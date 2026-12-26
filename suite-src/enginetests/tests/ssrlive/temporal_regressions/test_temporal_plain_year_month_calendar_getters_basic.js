/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_year_month_calendar_getters_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const value = new Temporal.PlainYearMonth(1976, 11);
        checkEval([value.daysInMonth, value.daysInYear, value.monthsInYear, value.inLeapYear].join(","), "30,366,12,true");
    

;__ce.end(undefined);
