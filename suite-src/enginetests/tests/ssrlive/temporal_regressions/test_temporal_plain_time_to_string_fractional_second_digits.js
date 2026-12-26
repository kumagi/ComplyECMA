/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_time_to_string_fractional_second_digits
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(Temporal.PlainTime.from("12:34:56.7895")
            .toString({ fractionalSecondDigits: 3 }), "12:34:56.789");
    

;__ce.end(undefined);
