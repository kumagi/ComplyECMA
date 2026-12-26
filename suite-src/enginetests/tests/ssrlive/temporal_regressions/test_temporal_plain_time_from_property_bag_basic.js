/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_time_from_property_bag_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainTime.from({ hour: 12, minute: 34, second: 56, millisecond: 987, microsecond: 654, nanosecond: 321 })
            .toString(), "12:34:56.987654321");
    

;__ce.end(undefined);
