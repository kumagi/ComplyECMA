/*---
description: jillclimb string_builtin::public::iteration_and_indexing
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const s = "𐀀\udfff";
const it = s[Symbol.iterator]();
const pair = it.next();
const lone = it.next();
checkEval(s[0].charCodeAt(0) === 0xd800 && pair.value.length === 2
  && lone.value === s[2] && !lone.done && it.next().done && it.next().done, "true");


;__ce.end(undefined);
