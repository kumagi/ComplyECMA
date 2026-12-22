/*---
description: jillclimb view_vm::nested_getters_and_operands
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var bytes = Uint8Array.fromHex("0102");
var order = "";
var operand = {
  valueOf: function() {
    order += "v";
    return 3;
  },
};
var opts = {
  get alphabet() {
    order += "a";
    Atomics.add(bytes, 0, operand);
    return "base64";
  },
  get omitPadding() {
    order += "o";
    return true;
  },
};
checkEval(bytes.toBase64(opts) === "BAI" && order === "avo" && bytes[0] === 4, "true");


;__ce.end(undefined);
