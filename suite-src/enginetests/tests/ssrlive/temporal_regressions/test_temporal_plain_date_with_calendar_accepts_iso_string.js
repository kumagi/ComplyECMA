/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_with_calendar_accepts_iso_string
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval(new Temporal.PlainDate(1976, 11, 18)
            .withCalendar("2020-01-01T00:00:00.000000000")
            .calendarId, "iso8601");
    

;__ce.end(undefined);
