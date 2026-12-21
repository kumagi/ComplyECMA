/*---
description: duk bi-json/test-bi-json-object.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
[object JSON]
true
TypeError
TypeError
===*/

/* [[Class]] is "JSON" */
print(Object.prototype.toString.call(JSON));

/* extensible */
print(Object.isExtensible(JSON));

try {
    // not constructable -> TypeError
    new JSON();
} catch (e) {
    print(e.name);
}

try {
    // not callable -> TypeError
    new JSON();
} catch (e) {
    print(e.name);
}


;__ce.end("[object JSON]\ntrue\nTypeError\nTypeError\n");
