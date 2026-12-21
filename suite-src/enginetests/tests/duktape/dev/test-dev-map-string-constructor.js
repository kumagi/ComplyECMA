/*---
description: duk dev/test-dev-map-string-constructor.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Common idiom of using String as a callback.
 */

/*===
["1","2","3","true","false","[object Object]","","foo,bar"]
===*/

function test() {
    print(JSON.stringify([ 1, 2, 3, true, false, {}, [], [ 'foo', 'bar' ] ].map(String)));
}

test();


;__ce.end("[\"1\",\"2\",\"3\",\"true\",\"false\",\"[object Object]\",\"\",\"foo,bar\"]\n");
