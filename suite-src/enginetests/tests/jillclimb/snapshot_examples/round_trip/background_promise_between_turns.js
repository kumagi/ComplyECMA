/*---
description: jillclimb snapshot_examples::round_trip::background_promise_between_turns
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let release, trace = "";
const gate = new Promise(resolve => {
  release = resolve;
});
async function work(seed) {
  trace += "start";
  const delta = await gate;
  trace += "/wake";
  return seed + delta;
}
work(40).then(n => {
  trace += "/" + n;
});
Promise.resolve().then(() => {
  trace += "/queued";
});
checkEval(trace === "start", "true");


;__ce.end(undefined);
