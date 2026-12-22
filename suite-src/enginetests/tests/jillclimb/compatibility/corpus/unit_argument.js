/*---
description: jillclimb compatibility::corpus::unit_argument
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// A single UTF-16 unit has an immediate ID, not a slot before the generator.
function* echo(unit) { yield unit; }
const saved = echo("\uD800");
checkEval(true, "true");


;__ce.end(undefined);
