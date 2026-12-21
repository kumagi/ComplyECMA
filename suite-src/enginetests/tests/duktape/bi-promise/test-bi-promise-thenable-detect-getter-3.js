/*---
description: duk bi-promise/test-bi-promise-thenable-detect-getter-3.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict, async]
---*/
/*---
duktape_polyfills:
  promise: true
---*/

/*===
done
.then getter, throw
reject: 123
===*/

var P = Promise.resolve().then(function (v) {
    var ret = {};
    Object.defineProperty(ret, 'then', {
        get: function () {
            print('.then getter, throw');
            throw 123;
        },
        enumerable: false, configurable: true
    });
    return ret;
}).then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', e);
});

print('done');


;__ce.end("done\n.then getter, throw\nreject: 123\n", $DONE);
