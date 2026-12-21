/*---
description: duk bi-promise/test-bi-promise-constructor-try-basic.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-base.js]
flags: [noStrict, async]
---*/
// https://github.com/tc39/proposal-promise-try

/*---
duktape_polyfills:
  promise: true
---*/

/*@include util-base.js@*/

/*===
function
try
1
propdesc try: value=function:try, writable=true, enumerable=false, configurable=true
done
===*/

print(typeof Promise.try);
print(Promise.try.name);
print(Promise.try.length);
print(Test.getPropDescString(Promise, 'try'));

print('done');


;__ce.end("function\ntry\n1\npropdesc try: value=function:try, writable=true, enumerable=false, configurable=true\ndone\n", $DONE);
