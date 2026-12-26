/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_time_with_updates_date_fields
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainDateTime(2000, 5, 2, 12, 34, 56, 987, 654, 321)
            .with({ year: 2001, month: 6, day: 3 })
            .toString(), "2001-06-03T12:34:56.987654321");
    

;__ce.end(undefined);
