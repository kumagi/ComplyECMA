/*---
description: duk bi-promise/test-bi-promise-resolve-self-resolution.js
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
reject: TypeError
===*/

var resolveFn;
var P = new Promise(function (resolve, reject) {
    resolveFn = resolve;
});

P.then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', e.name);
});

try {
    resolveFn(P);
} catch (e) {
    print('should not happen:', e);
}

print('done');


;__ce.end("done\nreject: TypeError\n", $DONE);
