/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_time_with_plain_time_defaults_to_midnight
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainDateTime.from("2015-12-07T03:24:30.0000035")
            .withPlainTime()
            .toString(), "2015-12-07T00:00:00");
    

;__ce.end(undefined);
