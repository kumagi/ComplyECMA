/*---
description: duk bi-arraybuffer/test-bi-arraybuffer-instance-properties.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*
 *  Properties of ArrayBuffer instances
 */

function encValue(v) {
    if (typeof v === 'function') { return 'function'; }
    return String(v);
}

/*===
byteLength true number 2
byteOffset false undefined undefined
length false undefined undefined
BYTES_PER_ELEMENT false undefined undefined
slice true function function
isView false undefined undefined
0 false undefined undefined
1 false undefined undefined
2 false undefined undefined
===*/

function arrayBufferInstancePropertiesTest() {
    var props = [
        'byteLength',
        'byteOffset',   // not present in spec, Duktape provides
        'length',       // not present in spec, Duktape provides
        'BYTES_PER_ELEMENT',
        'slice',
        'isView',       // not present for ArrayBuffer instances, only ArrayBuffer constructor
        '0', '1', '2'   // indexed props not present
    ];

    props.forEach(function (propname) {
        try {
            var buf = new ArrayBuffer(2);
            var val = buf[propname];
            print(propname, propname in buf, typeof val, encValue(val));
        } catch (e) {
            print(e.stack || e);
        }
    });
}

arrayBufferInstancePropertiesTest();


;__ce.end("byteLength true number 2\nbyteOffset false undefined undefined\nlength false undefined undefined\nBYTES_PER_ELEMENT false undefined undefined\nslice true function function\nisView false undefined undefined\n0 false undefined undefined\n1 false undefined undefined\n2 false undefined undefined\n");
