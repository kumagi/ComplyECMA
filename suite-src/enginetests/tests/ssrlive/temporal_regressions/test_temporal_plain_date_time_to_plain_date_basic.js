/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_time_to_plain_date_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainDateTime(2021, 12, 11, 1, 2, 3, 4, 5, 6)
            .toPlainDate()
            .toString(), "2021-12-11");
    

;__ce.end(undefined);
