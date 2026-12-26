/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_date_time_with_calendar_requires_argument
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        try {\n            new Temporal.PlainDateTime(1976, 11, 18, 15, 23, 30).withCalendar(undefined);\n            \"nope\";\n        } catch (e) {\n            e instanceof TypeError;\n        }\n    "), "true");

;__ce.end(undefined);
