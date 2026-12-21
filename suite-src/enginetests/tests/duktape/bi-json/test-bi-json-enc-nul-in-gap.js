/*---
description: duk bi-json/test-bi-json-enc-nul-in-gap.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Ensure gap/indent handling deals with NUL codepoints correctly.
 */

/*===
{
--<NUL>-->"foo": 1,
--<NUL>-->"bar": 2,
--<NUL>-->"quux": 3,
--<NUL>-->"baz": [
--<NUL>-->--<NUL>-->1,
--<NUL>-->--<NUL>-->2,
--<NUL>-->--<NUL>-->3
--<NUL>-->]
}
===*/

function nulInGapTest() {
    var obj = { foo: 1, bar: 2, quux: 3, baz: [ 1, 2, 3 ] };
    var res;

    // NUL in the middle of gap should not be an issue.
    res = JSON.stringify(obj, null, '--\u0000-->');

    print(res.replace(/\u0000/g, '<NUL>'));
}

nulInGapTest();


;__ce.end("{\n--<NUL>-->\"foo\": 1,\n--<NUL>-->\"bar\": 2,\n--<NUL>-->\"quux\": 3,\n--<NUL>-->\"baz\": [\n--<NUL>-->--<NUL>-->1,\n--<NUL>-->--<NUL>-->2,\n--<NUL>-->--<NUL>-->3\n--<NUL>-->]\n}\n");
