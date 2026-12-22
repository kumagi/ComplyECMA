/*---
description: jillclimb lower_iteration::iteration::segment_iterator
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let x = 4, s = 0;
for (const { index: i, segment: x } of new Intl.Segmenter().segment("abc")) {
  s = 10 * s + (i + 1);
}
checkEval(s + x, "127");


;__ce.end(undefined);
