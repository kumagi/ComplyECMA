/*---
description: jillclimb iterator_builtin::constructor
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let count = 0;
try {
  Iterator();
} catch (e) {
  if (e instanceof TypeError) count++;
}
try {
  new Iterator();
} catch (e) {
  if (e instanceof TypeError) count++;
}
function Target() {}
const obj = Reflect.construct(Iterator, [], Target);
Target.prototype = 9;
const alt = Reflect.construct(Iterator, [], Target);
const C = Iterator, p = C.prototype;
Iterator = 0;
checkEval(count === 2 && obj.constructor === Target && alt.constructor === C
  && Object.getPrototypeOf(alt) === p && alt[Symbol.toStringTag] === "Iterator", "true");


;__ce.end(undefined);
