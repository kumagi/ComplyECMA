/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_to_string_calendar_name
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainDate(2000, 5, 2).toString({ calendarName: "always" }), "2000-05-02[u-ca=iso8601]");
    

;__ce.end(undefined);
