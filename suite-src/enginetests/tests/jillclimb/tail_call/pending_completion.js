/*---
description: jillclimb tail_call::pending_completion
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function answer() {
  return 7;
}
function empty() {}
function Base() {
  this.n = 13;
  return answer();
}
class Derived extends Base {
  constructor() {
    super();
    return empty();
  }
}
class Invalid extends Base {
  constructor() {
    super();
    return answer();
  }
}
function* g() {
  return answer();
}
let rejected = false;
try {
  new Invalid();
} catch (e) {
  rejected = e instanceof TypeError;
}
let result = g().next();
checkEval(rejected && result.done && result.value === 7 && (new Derived()).n === 13, "true");


;__ce.end(undefined);
