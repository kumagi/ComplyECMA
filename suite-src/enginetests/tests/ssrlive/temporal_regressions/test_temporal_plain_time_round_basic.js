/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_time_round_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainTime.from("12:34:56.7895")
            .round({ smallestUnit: "millisecond" })
            .toString(), "12:34:56.79");
    

;__ce.end(undefined);
