/*---
description: ssrlive/javascript temporal_regressions::test_temporal_zoned_date_time_subtract_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.ZonedDateTime.from("2020-03-08T03:30:00-04:00[America/New_York]")
            .subtract({ hours: 1 })
            .toString(), "2020-03-08T01:30:00-05:00[America/New_York]");
    

;__ce.end(undefined);
