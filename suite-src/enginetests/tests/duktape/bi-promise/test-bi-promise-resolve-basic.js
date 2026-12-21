/*---
description: duk bi-promise/test-bi-promise-resolve-basic.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-base.js]
flags: [noStrict, async]
---*/
/*---
duktape_polyfills:
  promise: true
---*/

/*@include util-base.js@*/

/*===
function

false
1
propdesc length: value=1, writable=false, enumerable=false, configurable=true
done
===*/

var P = new Promise(function (resolve, reject_unused) {
    print(typeof resolve);

    // ES2015 says the function is anonymous.  In Node.js the name is 's',
    // in Firefox the name is '' and it is an own property.
    //
    // In Duktape the .name property is missing as own property and is
    // inherited as ''.
    print(resolve.name);
    print(Object.getOwnPropertyNames(resolve).indexOf('name') >= 0);
    //print(Test.getPropDescString(resolve 'name'));

    print(resolve.length);
    print(Test.getPropDescString(resolve, 'length'));
});

print('done');


;__ce.end("function\n\nfalse\n1\npropdesc length: value=1, writable=false, enumerable=false, configurable=true\ndone\n", $DONE);
