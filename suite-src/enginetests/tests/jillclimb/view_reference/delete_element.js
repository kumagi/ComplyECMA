/*---
description: jillclimb view_reference::delete_element
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let a = new Uint16Array([17]);
a["00"] = 99;
checkEval(!(delete a[0]) && a[0] === 17 && delete a["-0"] && delete a["00"]
  && a["00"] === undefined, "true");


;__ce.end(undefined);
