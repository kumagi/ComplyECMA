/*---
description: jillclimb vm_forward::revoked_new_target
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const proto = {}, log = [];
function C(x, y) {
  log.push("body");
  this.n = x + y;
  this.target = new.target;
}
function alternate(value) {
  const pair = Proxy.revocable(C, {
    get(t, k) {
      if (k !== "prototype") throw 1;
      log.push(k);
      pair.revoke();
      return value;
    },
  });
  return pair.proxy;
}
const bound = C.bind(null, 3);
const args = {
  length: 1,
  get 0() {
    log.push("arg");
    return 5;
  },
};
const target = alternate(proto);
const a = Reflect.construct(bound, args, target);
if (Object.getPrototypeOf(a) !== proto || a.n !== 8 || a.target !== target)
  throw 2;
let rejected = false;
try {
  Reflect.construct(bound, args, alternate(null));
} catch (e) {
  rejected = e instanceof TypeError;
}
checkEval(rejected && log.join() === "arg,prototype,body,arg,prototype", "true");


;__ce.end(undefined);
