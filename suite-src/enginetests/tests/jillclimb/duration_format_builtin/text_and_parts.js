/*---
description: jillclimb duration_format_builtin::text_and_parts
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const digital = new Intl.DurationFormat("en", { style: "digital" });
checkEval(digital.format("-PT0.125S") === "-0:00:00.125", "true");


;__ce.end(undefined);
