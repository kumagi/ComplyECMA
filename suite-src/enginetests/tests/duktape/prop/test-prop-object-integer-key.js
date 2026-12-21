/*---
description: duk prop/test-prop-object-integer-key.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
{"65":"C","123":"B","321":"A"}
===*/

function test() {
    var obj = { 321: 'A', '65': 'C', 123: 'B' };
    print(JSON.stringify(obj));
}

test();


;__ce.end("{\"65\":\"C\",\"123\":\"B\",\"321\":\"A\"}\n");
