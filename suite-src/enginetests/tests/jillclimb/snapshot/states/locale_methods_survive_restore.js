/*---
description: jillclimb snapshot::states::locale_methods_survive_restore
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(typeof Intl === "object" && delete globalThis.Intl, "true");


;__ce.end(undefined);
