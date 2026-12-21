/*---
description: duk bi-promise/test-bi-promise-thenable-reject-throw.js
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
2 function function
reject: 123
===*/

// Error thrown by thenable.then() is mapped to rejection.

var P = Promise.resolve().then(function () {
    return {
        then: function (resolve, reject) {
            print(arguments.length, typeof resolve, typeof reject);
            throw 123;
        }
    };
});
P.then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', e);
});

print('done');


;__ce.end("done\n2 function function\nreject: 123\n", $DONE);
