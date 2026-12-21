/*---
description: duk bi-promise/test-bi-promise-constructor-race-reject-single.js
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
race reject: Error: aiee
race reject: Error: aiee
===*/

var resolve1, reject1;
var resolve2, reject2;
var resolve3, reject3;

var P1 = new Promise(function (resolve, reject) {
    resolve1 = resolve; reject1 = reject;
});
var P2 = new Promise(function (resolve, reject) {
    resolve2 = resolve; reject2 = reject;
});
var P3 = new Promise(function (resolve, reject) {
    resolve3 = resolve; reject3 = reject;
});

var P = Promise.race([ P1, P2, P3 ]);
P.then(function (v) {
    print('race fulfill:', v);
}, function (e) {
    print('race reject:', String(e));
});

reject2(new Error('aiee'));

// Another .then() after resolution.
P.then(function (v) {
    print('race fulfill:', v);
}, function (e) {
    print('race reject:', String(e));
});

print('done');


;__ce.end("done\nrace reject: Error: aiee\nrace reject: Error: aiee\n", $DONE);
