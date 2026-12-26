/*---
description: yantra es5/Objects/Global/encodeURI.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const uri = "https://mozilla.org/?x=шеллы";
const encoded = encodeURI(uri);

assert.strictEqual("https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B", encoded);

assert.strictEqual(uri, decodeURI(encoded));
;__ce.end(undefined);
