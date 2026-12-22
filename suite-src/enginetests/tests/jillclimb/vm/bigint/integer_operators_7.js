/*---
description: jillclimb vm::bigint::integer_operators_7
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const tie = 1n - (1n << 54n), rounded = Number(tie);
checkEval(rounded === -18014398509481984 && tie > rounded && rounded < tie
  && tie != rounded, "true");


;__ce.end(undefined);
