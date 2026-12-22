/*---
description: jillclimb module_jobs::legacy_adapter_resume
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
// Both conversions fail before any native request. Only a return lookup
// can hand the private iterator and its unvisited tail to the getter.
checkEval((() => {
  const proto = Object.getPrototypeOf([][Symbol.iterator]());
  const seen = [];
  Object.defineProperty(proto, "return", {
    configurable: true,
    get() {
      seen.push(this.next().value);
    },
  });
  const secret = {};
  const sentinel = {};
  const bad = {
    toString() {
      throw sentinel;
    },
  };
  try {
    new Tag({ parameters: [bad, secret] });
    return -1;
  } catch (error) {
    if (error !== sentinel) return -1;
  }
  try {
    validate(new Uint8Array(), { builtins: [bad, secret] });
    return -1;
  } catch (error) {
    if (error !== sentinel) return -1;
  }
  delete proto.return;
  return seen.every((value) => value === secret) ? seen.length : -1;
})(), "-1");


;__ce.end(undefined);
