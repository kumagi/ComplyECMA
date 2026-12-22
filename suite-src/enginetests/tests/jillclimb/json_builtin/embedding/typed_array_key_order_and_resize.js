/*---
description: jillclimb json_builtin::embedding::typed_array_key_order_and_resize
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const buffer = new ArrayBuffer(3, { maxByteLength: 4 });
const a = new Uint8Array(buffer);
a[0] = 1;
a[1] = 2;
a[2] = 3;
a["01"] = 4;
a[Symbol()] = 5;
let order = "";
const text = JSON.stringify(a, function(k, v) {
  if (k === "") return v;
  if (this !== a) throw 1;
  order += k + "/";
  if (k === "0") buffer.resize(1);
  if (k === "1" || k === "2") {
    if (v !== undefined) throw 2;
    return null;
  }
  return v;
});
checkEval(text === "{\"0\":1,\"1\":null,\"2\":null,\"01\":4}" && order === "0/1/2/01/"
  && JSON.stringify(a, ["01", 0, "length"])
    === "{\"01\":4,\"0\":1,\"length\":1}", "true");


;__ce.end(undefined);
