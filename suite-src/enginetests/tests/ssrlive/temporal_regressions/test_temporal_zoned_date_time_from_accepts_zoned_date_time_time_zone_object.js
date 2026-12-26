/*---
description: ssrlive/javascript temporal_regressions::test_temporal_zoned_date_time_from_accepts_zoned_date_time_time_zone_object
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.ZonedDateTime.from({
            year: 2000,
            month: 5,
            day: 2,
            timeZone: new Temporal.ZonedDateTime(0n, "UTC")
        }).timeZoneId, "UTC");
    

;__ce.end(undefined);
