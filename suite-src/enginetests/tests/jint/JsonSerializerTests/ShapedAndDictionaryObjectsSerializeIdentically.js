/*---
description: jint JsonSerializerTests::ShapedAndDictionaryObjectsSerializeIdentically
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var shaped = JSON.parse('{"a":1,"b":"x","c":[1,2],"d":{"e":null},"f":1.5,"g":true}');
var dict = JSON.parse('{"a":1,"b":"x","c":[1,2],"d":{"e":null},"f":1.5,"g":true}');
delete dict.g;              // deopts to dictionary mode
dict.g = true;              // re-added at the same (last) position
checkEval(JSON.stringify(shaped) === JSON.stringify(dict)
    && JSON.stringify(shaped, null, 2) === JSON.stringify(dict, null, 2)
    && JSON.stringify(shaped) === '{"a":1,"b":"x","c":[1,2],"d":{"e":null},"f":1.5,"g":true}', "true");

;__ce.end(undefined);
