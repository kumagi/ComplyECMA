/*---
description: jillclimb array_from_async::public::late_async_close
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ok = false,
  token = {},
  trace = 0,
  s = {
    next() {
      return { value: 7 };
    },
  };
s[Symbol.asyncIterator] = function() {
  return this;
};
Array.fromAsync(s, function(v) {
  trace = v;
  s.return = function() {
    trace = trace * 10 + 2;
    return {
      then(resolve, reject) {
        trace = trace * 10 + 3;
        reject(9);
      },
    };
  };
  return Promise.reject(token);
}).then(null, e => {
  ok = e === token && trace === 723;
});
checkEval(trace === 0 && !ok, "true");


;__ce.end(undefined);
