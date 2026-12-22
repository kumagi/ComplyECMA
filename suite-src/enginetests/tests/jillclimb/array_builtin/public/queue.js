/*---
description: jillclimb array_builtin::public::queue
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let trace = 0;
function add(n) {
  trace = 10 * trace + n;
}
function copy() {
  return Array.prototype.slice.call(arguments, 1);
}
let events = copy("name", function() {
  add(2);
}, function() {
  add(3);
});
let saved = events.slice();
events.pop();
events.shift();
saved.unshift(function() {
  add(1);
});
saved.push(function() {
  add(4);
});
while (saved.length) { saved.shift()(); }
checkEval(events.length === 0 && trace === 1234, "true");


;__ce.end(undefined);
