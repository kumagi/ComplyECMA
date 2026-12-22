/*---
description: jillclimb parser::class_names_and_initializers_4
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
(class {
  constructor() {}
  ["constructor"]() {}
  static ["prototype"];
});

});

;__ce.end(undefined);
