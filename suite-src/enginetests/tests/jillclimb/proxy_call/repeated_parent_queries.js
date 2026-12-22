/*---
description: jillclimb proxy_call::repeated_parent_queries
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function C() {}
let visits = 0;
const node = new Proxy(
  {},
  {
    getPrototypeOf() {
      return ++visits < 512 ? node : C.prototype;
    },
  },
);
checkEval(node instanceof C && visits === 512, "true");


;__ce.end(undefined);
