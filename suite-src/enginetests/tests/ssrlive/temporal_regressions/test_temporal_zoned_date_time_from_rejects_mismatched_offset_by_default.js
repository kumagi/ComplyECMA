/*---
description: ssrlive/javascript temporal_regressions::test_temporal_zoned_date_time_from_rejects_mismatched_offset_by_default
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(evalText("\n        try {\n            Temporal.ZonedDateTime.from(\"1970-01-01T00:00-04:15[+01:00]\");\n            \"nope\";\n        } catch (e) {\n            e instanceof RangeError;\n        }\n    "), "true");

;__ce.end(undefined);
