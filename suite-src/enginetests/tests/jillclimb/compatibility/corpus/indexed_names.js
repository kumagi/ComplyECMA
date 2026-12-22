/*---
description: jillclimb compatibility::corpus::indexed_names
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Preserve forward and backward references to colliding capture names.
const indexedNames = /^\k<tail>(?<aa>a)(?<bb>b)(?<dd>c)(?<tail>d)\k<bb>\k<tail>$/d;
const lookup = input => indexedNames.exec(input);
checkEval(lookup("abcdbd").groups.aa === "a", "true");


;__ce.end(undefined);
