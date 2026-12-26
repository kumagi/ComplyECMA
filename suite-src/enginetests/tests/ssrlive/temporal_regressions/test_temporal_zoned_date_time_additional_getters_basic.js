/*---
description: ssrlive/javascript temporal_regressions::test_temporal_zoned_date_time_additional_getters_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const value = new Temporal.ZonedDateTime(217178610123456789n, "+01:00");
        checkEval([
          value.offset,
          value.offsetNanoseconds,
          value.dayOfWeek,
          value.dayOfYear,
          value.daysInWeek,
        ].join(","), "+01:00,3600000000000,4,323,7");
    

;__ce.end(undefined);
