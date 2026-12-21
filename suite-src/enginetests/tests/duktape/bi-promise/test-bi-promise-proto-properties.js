/*---
description: duk bi-promise/test-bi-promise-proto-properties.js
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
object
propdesc then: value=function:then, writable=true, enumerable=false, configurable=true
propdesc catch: value=function:catch, writable=true, enumerable=false, configurable=true
propdesc constructor: value=function:Promise, writable=true, enumerable=false, configurable=true
propdesc Symbol(Symbol.toStringTag): value="Promise", writable=false, enumerable=false, configurable=true
true
done
===*/

var proto = Promise.prototype;
print(typeof proto);
print(Test.getPropDescString(proto, 'then'));
print(Test.getPropDescString(proto, 'catch'));
print(Test.getPropDescString(proto, 'constructor'));
print(Test.getPropDescString(proto, Symbol.toStringTag));
print(proto.constructor === Promise);

print('done');


;__ce.end("object\npropdesc then: value=function:then, writable=true, enumerable=false, configurable=true\npropdesc catch: value=function:catch, writable=true, enumerable=false, configurable=true\npropdesc constructor: value=function:Promise, writable=true, enumerable=false, configurable=true\npropdesc Symbol(Symbol.toStringTag): value=\"Promise\", writable=false, enumerable=false, configurable=true\ntrue\ndone\n", $DONE);
