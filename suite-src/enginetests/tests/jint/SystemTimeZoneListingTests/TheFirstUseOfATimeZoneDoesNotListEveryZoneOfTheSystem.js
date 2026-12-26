/*---
description: jint SystemTimeZoneListingTests::TheFirstUseOfATimeZoneDoesNotListEveryZoneOfTheSystem
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.ZonedDateTime.from('2020-06-01T00:00[Europe/Helsinki]').offset, "+03:00");

;__ce.end(undefined);
