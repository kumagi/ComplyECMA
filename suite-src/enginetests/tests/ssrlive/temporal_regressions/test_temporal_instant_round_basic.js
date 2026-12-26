/*---
description: ssrlive/javascript temporal_regressions::test_temporal_instant_round_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.Instant.from("1970-01-01T00:00:00.0005005Z")
            .round("microsecond")
            .toString(), "1970-01-01T00:00:00.000501Z");
    

;__ce.end(undefined);
