/*---
description: duk bi-promise/test-bi-promise-thenable-detect-getter-2.js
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
fulfill: object ret
===*/

var P = Promise.resolve().then(function (v) {
    var ret = { who: 'ret' };
    Object.defineProperty(ret, 'then', {
        get: function () {
            print('.then getter');
            return 'non-callable';
        },
        enumerable: false, configurable: true
    });
    return ret;
}).then(function (v) {
    print('fulfill:', typeof v, v.who);
}, function (e) {
    print('reject:', e);
});

print('done');


;__ce.end("done\n.then getter\nfulfill: object ret\n", $DONE);
