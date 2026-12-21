/*---
description: nova garbageCollectionCall.test.js
info: source=nova license=MPL-2.0 rev=726b174
includes: [host.js]
flags: [noStrict]
---*/
try {
  runFunction(new Array(256));
} catch (err) {
  print("Error call");
  print(err.message);
  print("Error taking");
}

;__ce.end(undefined);
