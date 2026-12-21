/*---
description: sm ecma_5/JSON/stringify-dropping-elements.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_5-shell.js, sm-ecma_5-JSON-shell.js, sm-shell.js]
flags: [noStrict]
---*/
assertEq(JSON.stringify({foo: 123}),
         '{"foo":123}');
assertEq(JSON.stringify({foo: 123, bar: function () {}}),
         '{"foo":123}');
assertEq(JSON.stringify({foo: 123, bar: function () {}, baz: 123}),
         '{"foo":123,"baz":123}');

assertEq(JSON.stringify([123]),
         '[123]');
assertEq(JSON.stringify([123, function () {}]),
         '[123,null]');
assertEq(JSON.stringify([123, function () {}, 456]),
         '[123,null,456]');

/******************************************************************************/

if (typeof reportCompare === "function")
  reportCompare(true, true);

print("Tests complete");

;__ce.end(undefined);
