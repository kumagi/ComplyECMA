/*---
description: jillclimb reflect_builtin::proxy::changed_during_definition_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let p = Proxy.revocable(
    {},
    {
      defineProperty() {
        throw 1;
      },
    },
  ),
  ran = 0,
  err;
let d = {
  get value() {
    ran++;
    p.revoke();
    return 2;
  },
};
try {
  Reflect.defineProperty(p.proxy, 813421, d);
} catch (e) {
  err = e;
}
checkEval(ran === 1 && err instanceof TypeError, "true");


;__ce.end(undefined);
