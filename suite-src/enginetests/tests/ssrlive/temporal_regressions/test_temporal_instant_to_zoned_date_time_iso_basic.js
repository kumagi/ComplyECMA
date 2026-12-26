/*---
description: ssrlive/javascript temporal_regressions::test_temporal_instant_to_zoned_date_time_iso_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.Instant.from("1970-01-01T00:00:00Z")
            .toZonedDateTimeISO("UTC")
            .toString(), "1970-01-01T00:00:00+00:00[UTC]");
    

;__ce.end(undefined);
