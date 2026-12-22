/*---
description: jillclimb lower_member::delete_references
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(delete (null?.[missing()]), "true");


;__ce.end(undefined);
