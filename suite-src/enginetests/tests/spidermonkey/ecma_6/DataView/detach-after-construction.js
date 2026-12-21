/*---
description: sm ecma_6/DataView/detach-after-construction.js
info: source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev=mozjs-45.0.2
includes: [host.js, sm-prelude.js, sm-root-shell.js, sm-ecma_6-shell.js, sm-shell.js]
flags: [noStrict]
---*/
// |reftest| skip-if(!xulRuntime.shell)

for (var neuterArg of ['change-data', 'same-data']) {
    var buf = new ArrayBuffer([1,2]);
    var bufView = new DataView(buf);

    neuter(buf, neuterArg);

    assertThrowsInstanceOf(()=>bufView.getInt8(0), TypeError);
}

if (typeof reportCompare === 'function')
    reportCompare(0,0,"OK");

;__ce.end(undefined);
