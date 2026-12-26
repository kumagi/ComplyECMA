/*---
description: ssrlive/javascript temporal_regressions::test_temporal_instant_to_string_with_time_zone
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.Instant.from("1970-01-01T00:00:00Z")
            .toString({ timeZone: "UTC" }), "1970-01-01T00:00:00+00:00");
    

;__ce.end(undefined);
