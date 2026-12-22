/*---
description: jillclimb cache::storage::source
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("{\n  let x = \"\ud83e\ude81\";\n  /abc/;\n  /(\ud83e\ude81)+/du;\n  x;\n}\n"), "\ud83e\ude81");

;__ce.end(undefined);
