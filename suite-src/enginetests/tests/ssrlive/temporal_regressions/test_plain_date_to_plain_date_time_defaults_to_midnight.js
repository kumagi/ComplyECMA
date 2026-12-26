/*---
description: ssrlive/javascript temporal_regressions::test_plain_date_to_plain_date_time_defaults_to_midnight
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainDate.from("2020-01-01")
            .toPlainDateTime()
            .toString(), "2020-01-01T00:00:00");
    

;__ce.end(undefined);
