/*---
description: lumen tests::template_with_comments_in_substitution
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
`${ 1 /* a's */ + 2 }`
;
let x=5; checkEval(`${ x // it's x
}`, "5");

;__ce.end(undefined);
