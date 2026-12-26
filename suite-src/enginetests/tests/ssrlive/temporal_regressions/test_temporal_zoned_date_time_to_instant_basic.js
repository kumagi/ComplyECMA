/*---
description: ssrlive/javascript temporal_regressions::test_temporal_zoned_date_time_to_instant_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.ZonedDateTime.from("2019-10-29T10:46:38.271986102+01:00[+01:00]")
            .toInstant()
            .toString(), "2019-10-29T09:46:38.271986102Z");
    

;__ce.end(undefined);
