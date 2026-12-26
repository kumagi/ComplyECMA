/*---
description: ssrlive/javascript temporal_regressions::test_plain_date_to_zoned_date_time_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainDate.from("2020-01-01")
            .toZonedDateTime({ timeZone: "UTC", plainTime: "12:00" })
            .toString(), "2020-01-01T12:00:00+00:00[UTC]");
    

;__ce.end(undefined);
