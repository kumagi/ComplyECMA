/*---
description: duk bi-promise/test-bi-promise-constructor-reject-thenable.js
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
reject: object
thenable object
===*/

// Thenable objects are not recognized by rejection.

var P = Promise.reject({
    then: function (resolve, reject) {
        print('thenable called');
        reject(new Error('aiee'));
    },
    who: 'thenable object'
});
P.then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', typeof e);
    print(e.who);
});

print('done');


;__ce.end("done\nreject: object\nthenable object\n", $DONE);
