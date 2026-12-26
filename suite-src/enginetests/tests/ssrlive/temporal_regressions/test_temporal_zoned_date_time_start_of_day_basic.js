/*---
description: ssrlive/javascript temporal_regressions::test_temporal_zoned_date_time_start_of_day_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const ns = 10000n * 86400_000_000_000n + 7272_123_456_789n;
        checkEval(new Temporal.ZonedDateTime(ns, "UTC").startOfDay().epochNanoseconds, "864000000000000000");
    

;__ce.end(undefined);
