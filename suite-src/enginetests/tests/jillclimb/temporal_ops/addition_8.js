/*---
description: jillclimb temporal_ops::addition_8
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(Temporal.PlainDate.from("2020-09-11[u-ca=coptic]").add("P13M").equals(
  "2021-09-11[u-ca=coptic]",
), "true");


;__ce.end(undefined);
