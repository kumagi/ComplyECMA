/*---
description: duk bi-promise/test-bi-promise-constructor-all-empty.js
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
fulfill
object
[object Array]
0
===*/

// Empty list is an important corner case, and also exercises the specific
// .all() path where an immediate completion is checked for.

Promise.all([]).then(function (v) {
    print('fulfill');
    print(typeof v);
    print(Object.prototype.toString.call(v));
    print(v.length);
}, function (e) {
    print('reject:', e);
});

print('done');


;__ce.end("done\nfulfill\nobject\n[object Array]\n0\n", $DONE);
