/*---
description: duk bi-json/test-bi-json-enc-proxy-side-effect.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
get: toJSON
ownKeys
get: foo
get: bar
{"foo":"FOO","bar":"BAR"}
===*/

function test() {
    var O = { foo: 1, bar: 2 };  // no 'quux' in target
    var P = new Proxy(O, {
        ownKeys: function (targ) {
            print('ownKeys');
            return [ 'foo', 'bar', 'quux' ];
        },
        get: function (targ, key, recv) {
            print('get:', key);
            if (key === 'foo') {
                return 'FOO';
            } else if (key === 'bar') {
                return 'BAR';
            } else if (key === 'quux') {
                return 'QUUX';
            } else {
                return void 0;
            }
        }
    });

    var res = JSON.stringify(P);
    print(res);
}

test();


;__ce.end("get: toJSON\nownKeys\nget: foo\nget: bar\n{\"foo\":\"FOO\",\"bar\":\"BAR\"}\n");
