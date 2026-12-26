/*---
description: ssrlive/javascript temporal_regressions::test_temporal_plain_year_month_from_rejects_utc_designator
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        try {\n            Temporal.PlainYearMonth.from(\"2021-07-16T00:00Z\");\n            \"nope\";\n        } catch (e) {\n            e instanceof RangeError;\n        }\n    "), "true");

;__ce.end(undefined);
