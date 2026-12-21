/*---
description: duk bi-promise/test-bi-promise-constructor-resolve-thenable.js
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
thenable called
reject: Error: aiee
===*/

var P = Promise.resolve({
    then: function (resolve, reject) {
        print('thenable called');
        reject(new Error('aiee'));
    }
});
P.then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', String(e));
});

print('done');


;__ce.end("done\nthenable called\nreject: Error: aiee\n", $DONE);
