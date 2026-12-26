/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_time_calendar_getters_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const dateTime = new Temporal.PlainDateTime(1976, 11, 18, 15, 23, 30, 123, 456, 789);
        checkEval([
          dateTime.dayOfWeek,
          dateTime.dayOfYear,
          dateTime.daysInMonth,
          dateTime.daysInWeek,
          dateTime.daysInYear,
          dateTime.monthsInYear,
          dateTime.inLeapYear,
          dateTime.weekOfYear,
          dateTime.yearOfWeek,
        ].join(","), "4,323,30,7,366,12,true,47,1976");
    

;__ce.end(undefined);
