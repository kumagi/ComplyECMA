/*---
description: ssrlive/javascript temporal_regressions::test_temporal_compare_basics
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval([
          Temporal.PlainDate.compare("1976-11-18", "2019-06-30"),
          Temporal.ZonedDateTime.compare(
            "1976-11-18T15:23:30.123456789+01:00[+01:00]",
            "2019-10-29T10:46:38.271986102+01:00[+01:00]"
          )
        ].join(","), "-1,-1");
    

;__ce.end(undefined);
