/*---
description: jillclimb regexp_builtin::script::lazy_matches
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const re = new RegExp("", "ug");
re.lastIndex = 1;
const it = re[Symbol.matchAll]("x🐛");
re.lastIndex = 7;
const first = it.next();
const second = it.next();
checkEval(first.done === false && first.value.index === 1
  && second.value.index === 3 && it.next().done
  && it.next().done && re.lastIndex === 7, "true");


;__ce.end(undefined);
