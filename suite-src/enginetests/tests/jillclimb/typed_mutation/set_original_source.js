/*---
description: jillclimb typed_mutation::set_original_source
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var target = new Uint8Array(2);
var source = new Uint8Array([1]);
var args = [source, {
  valueOf() {
    args[0] = new Uint8Array([255]);
    source[0] = 2;
    return 1;
  },
}];
Reflect.apply(target.set, target, args);
checkEval(target[0] === 0 && target[1] === 2, "true");


;__ce.end(undefined);
