/*---
description: rhino addition.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
let o = ({ toString: () => "foo", valueOf: () => 123 });

assertEquals("123bar", o + "bar");
assertEquals("bar123", "bar" + o);

assertEquals(1123, o + 1000);
assertEquals(1123, 1000 + o);

let stuff = "bar";
assertEquals("123bar", o + stuff);
assertEquals("bar123", stuff + o);

assertEquals("123bar", o + String("bar"));
assertEquals("bar123", String("bar") + o);

"success";

;__ce.end(undefined);
