/*---
description: duk bi-promise/test-bi-promise-constructor-try-exec-order.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict, async]
---*/
/*---
duktape_polyfills:
  promise: true
---*/

/*===
call Promise.try()
argument called
call returned
done
.then() called
===*/

print('call Promise.try()');
var P = Promise.try(function () {
    print('argument called');
});
P.then(function () {
    print('.then() called');
});
print('call returned');
print('done');


;__ce.end("call Promise.try()\nargument called\ncall returned\ndone\n.then() called\n", $DONE);
