/*---
description: jillclimb duration_format_builtin::snapshot
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const f = new Intl.DurationFormat("en-u-nu-mathbold", { style: "digital" });
const a = f;
const regional = new Intl.DurationFormat("de-AT-u-nu-thai");
const d = Temporal.Duration.from("PT1S");
checkEval(true, "true");


;__ce.end(undefined);
