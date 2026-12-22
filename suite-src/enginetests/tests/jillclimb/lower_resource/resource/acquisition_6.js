/*---
description: jillclimb lower_resource::resource::acquisition_6
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let r = new Intl.Segmenter().segment("abcd")[Symbol.iterator]();
r[Symbol.dispose] = r.next;
{
  using a = r, b = r;
  r[Symbol.dispose] = null;
}
checkEval(r.next().value.index, "2");


;__ce.end(undefined);
