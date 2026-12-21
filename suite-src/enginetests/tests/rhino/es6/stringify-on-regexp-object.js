/*---
description: rhino es6/stringify-on-regexp-object.js
info: source=rhino-jstests license=MPL-2.0 rev=d83cecf
includes: [host.js, mjsunit.js]
flags: [noStrict]
---*/
const regexp = new RegExp();
assertEquals('{}', JSON.stringify(regexp))

const regExpWithProperties = new RegExp();
regExpWithProperties.color = 'red';
assertEquals('{"color":"red"}', JSON.stringify(regExpWithProperties));

"success";
;__ce.end(undefined);
