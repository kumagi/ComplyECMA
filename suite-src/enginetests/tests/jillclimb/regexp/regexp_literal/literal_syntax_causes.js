/*---
description: jillclimb regexp::regexp_literal::literal_syntax_causes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("SyntaxError", "/*\ud83d\udd12*/ /ok/; if (false) ");

;__ce.end(undefined);
