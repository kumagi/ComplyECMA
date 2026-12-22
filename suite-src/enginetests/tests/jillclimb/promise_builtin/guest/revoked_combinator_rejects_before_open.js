/*---
description: jillclimb promise_builtin::guest::revoked_combinator_rejects_before_open
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((() => {
  const promise = {};
  let trace = "";
  const source = {
    get [Symbol.iterator]() {
      trace += "iterator ";
    },
  };
  const ctor = Proxy.revocable(function(executor) {
    trace += "construct ";
    executor(() => {
      trace += "resolve ";
    }, error => {
      trace += error instanceof TypeError ? "reject" : "wrong";
    });
    ctor.revoke();
    return promise;
  }, {});
  ctor.proxy.resolve = value => value;
  return Promise.all.call(ctor.proxy, source) === promise
    && trace === "construct reject";
})(), "true");


;__ce.end(undefined);
