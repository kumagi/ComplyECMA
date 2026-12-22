/*---
description: jillclimb proxy_call::invalid_arguments
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// ProxyCreate rejects primitives without reflecting their contents.
for (const create of [(t, h) => new Proxy(t, h), Proxy.revocable]) {
  for (const target of [false, true]) {
    let message;
    for (const value of [17, 23, "text", 42n, Symbol("key"), null]) {
      try {
        if (target) create(value, {});
        else create({}, value);
        throw 1;
      } catch (error) {
        if (!(error instanceof TypeError)) throw error;
        if (message !== undefined && message !== error.message) throw 2;
        message = error.message;
      }
    }
  }
}
checkEval(new Proxy({ x: true }, {}).x, "true");


;__ce.end(undefined);
