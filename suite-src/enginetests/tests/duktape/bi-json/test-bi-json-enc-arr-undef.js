/*---
description: duk bi-json/test-bi-json-enc-arr-undef.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
[]
[]
[null]
[
  null
]
[null,null]
[
  null,
  null
]
[null,null,null]
[
  null,
  null,
  null
]
[null,"foo",null,"bar",null]
[
  null,
  "foo",
  null,
  "bar",
  null
]
===*/

function arrayUndefinedTest() {
    print(JSON.stringify([]));
    print(JSON.stringify([], null, 2));
    print(JSON.stringify([undefined]));
    print(JSON.stringify([undefined], null, 2));
    print(JSON.stringify([undefined,undefined]));
    print(JSON.stringify([undefined,undefined], null, 2));
    print(JSON.stringify([undefined,undefined,undefined]));
    print(JSON.stringify([undefined,undefined,undefined], null, 2));

    print(JSON.stringify([undefined, 'foo', undefined, 'bar', undefined]));
    print(JSON.stringify([undefined, 'foo', undefined, 'bar', undefined], null, 2));
}

arrayUndefinedTest();


;__ce.end("[]\n[]\n[null]\n[\n  null\n]\n[null,null]\n[\n  null,\n  null\n]\n[null,null,null]\n[\n  null,\n  null,\n  null\n]\n[null,\"foo\",null,\"bar\",null]\n[\n  null,\n  \"foo\",\n  null,\n  \"bar\",\n  null\n]\n");
