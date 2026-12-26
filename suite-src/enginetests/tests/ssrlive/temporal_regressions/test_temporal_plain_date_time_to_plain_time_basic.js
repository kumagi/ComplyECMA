/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_time_to_plain_time_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainDateTime.from("2020-02-12T11:42:56.987654321+01:00[Europe/Amsterdam]")
            .toPlainTime()
            .toString(), "11:42:56.987654321");
    

;__ce.end(undefined);
