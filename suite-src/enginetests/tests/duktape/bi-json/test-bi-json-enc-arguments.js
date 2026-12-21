/*---
description: duk bi-json/test-bi-json-enc-arguments.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
3
{"0":"foo","1":"bar","2":"quux","3":"baz"}
===*/

function func() {
    return arguments;
}

function test() {
    var args = func('foo', 'bar', 'quux');
    args[3] = 'baz';
    print(args.length);
    print(JSON.stringify(args));
}

test();


;__ce.end("3\n{\"0\":\"foo\",\"1\":\"bar\",\"2\":\"quux\",\"3\":\"baz\"}\n");
