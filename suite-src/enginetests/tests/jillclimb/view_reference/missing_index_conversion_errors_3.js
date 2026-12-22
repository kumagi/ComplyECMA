/*---
description: jillclimb view_reference::missing_index_conversion_errors_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
var a = new Uint8Array(0);
a["-0"] = {
  valueOf: function() {
    return 2n;
  },
};

});

;__ce.end(undefined);
