/*---
description: ssrlive/javascript temporal_regressions::test_temporal_duration_subtract_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.Duration.from("PT5H30M")
            .subtract("PT45M")
            .toString(), "PT4H45M");
    

;__ce.end(undefined);
