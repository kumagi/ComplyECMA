/*---
description: duk bi-promise/test-bi-promise-thenable-detect-getter-1.js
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
.then getter
then() called
fulfill: 123
===*/

var P = Promise.resolve().then(function (v) {
    var ret = {};
    Object.defineProperty(ret, 'then', {
        get: function () {
            print('.then getter');
            return function (resolve, reject) {
                print('then() called');
                resolve(123);
            };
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


;__ce.end("done\n.then getter\nthen() called\nfulfill: 123\n", $DONE);
