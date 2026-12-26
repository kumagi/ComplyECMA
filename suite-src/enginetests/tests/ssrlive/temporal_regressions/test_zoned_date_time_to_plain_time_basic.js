/*---
description: ssrlive/javascript temporal_regressions::test_zoned_date_time_to_plain_time_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.ZonedDateTime.from("2019-10-29T09:46:38.271986102Z[-07:00]")
            .toPlainTime()
            .toString(), "02:46:38.271986102");
    

;__ce.end(undefined);
