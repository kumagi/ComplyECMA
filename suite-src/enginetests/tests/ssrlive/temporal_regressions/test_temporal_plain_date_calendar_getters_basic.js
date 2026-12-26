/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_calendar_getters_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const date = new Temporal.PlainDate(1976, 11, 18);
        checkEval([
          date.dayOfWeek,
          date.dayOfYear,
          date.daysInMonth,
          date.daysInWeek,
          date.daysInYear,
          date.monthsInYear,
          date.inLeapYear,
          date.weekOfYear,
          date.yearOfWeek,
        ].join(","), "4,323,30,7,366,12,true,47,1976");
    

;__ce.end(undefined);
