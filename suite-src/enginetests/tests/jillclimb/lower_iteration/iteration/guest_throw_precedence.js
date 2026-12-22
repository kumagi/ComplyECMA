/*---
description: jillclimb lower_iteration::iteration::guest_throw_precedence
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let it = {}, closed = 0, seen = 0;
it[Symbol.iterator] = () => it;
it.next = () => ({ value: 1 });
it.return = () => {
  closed++;
  throw 2;
};
try {
  for (const x of it) throw x;
} catch (e) {
  seen = e;
}
try {
  for (const x of it) break;
} catch (e) {
  seen = seen * 10 + e;
}
it.next = () => {
  throw 3;
};
try {
  for (const x of it) break;
} catch (e) {
  seen = seen * 10 + e;
}
checkEval(10 * seen + closed, "1232");


;__ce.end(undefined);
