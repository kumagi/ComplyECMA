/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_month_day_from_invalid_month_code_still_throws_with_numeric_month
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        try {\n            Temporal.PlainMonthDay.from({ month: 1, monthCode: \"M00\", day: 17 });\n            \"nope\";\n        } catch (e) {\n            e instanceof RangeError;\n        }\n    "), "true");

;__ce.end(undefined);
