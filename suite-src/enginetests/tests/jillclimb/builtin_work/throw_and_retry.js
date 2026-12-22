/*---
description: jillclimb builtin_work::throw_and_retry
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const a = [2, 1];
let result = 0;
try {
  a.sort(() => {
    throw 7;
  });
} catch (e) {
  result = e + a[0];
}
checkEval(result + a.sort()[0], "10");


;__ce.end(undefined);
