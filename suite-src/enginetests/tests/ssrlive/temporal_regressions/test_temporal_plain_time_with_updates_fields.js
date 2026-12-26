/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_time_with_updates_fields
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainTime(12, 34, 56, 987, 654, 321)
            .with({ hour: 1, minute: 2, second: 3 })
            .toString(), "01:02:03.987654321");
    

;__ce.end(undefined);
