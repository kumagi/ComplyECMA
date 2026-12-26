/*---
description: ssrlive/javascript temporal_regressions::test_temporal_now_returns_intrinsic_instances
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval([
          Temporal.Now.instant() instanceof Temporal.Instant,
          Temporal.Now.plainDateISO() instanceof Temporal.PlainDate,
          Temporal.Now.plainTimeISO("UTC") instanceof Temporal.PlainTime,
          Temporal.Now.plainDateTimeISO() instanceof Temporal.PlainDateTime,
          typeof Temporal.Now.timeZoneId()
        ].join(","), "true,true,true,true,string");
    

;__ce.end(undefined);
