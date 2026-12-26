/*---
description: ssrlive/javascript temporal_regressions::test_temporal_instant_from_epoch_factories_basic
info: source=ssrlive/javascript license=MIT rev=2ed3c773
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        checkEval([
          Temporal.Instant.fromEpochMilliseconds(217175010123).epochNanoseconds,
          Temporal.Instant.fromEpochNanoseconds(217175010123456789n).epochNanoseconds,
        ].join(","), "217175010123000000,217175010123456789");
    

;__ce.end(undefined);
