/*---
description: jillclimb async_iterator::dispose_lookup_outcomes
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const dispose = (async function*() {})()[Symbol.asyncDispose], token = {};
let trace = "";
dispose.call(null).catch(e => {
  trace += e instanceof TypeError ? "n" : "?";
});
dispose.call({}).then(v => {
  trace += v === undefined ? "a" : "?";
});
dispose.call({ return: false }).catch(e => {
  trace += e instanceof TypeError ? "t" : "?";
});
dispose.call({
  get return() {
    trace += "g";
    throw token;
  },
})
  .catch(e => {
    trace += e === token ? "e" : "?";
  });
checkEval(trace === "g", "true");


;__ce.end(undefined);
