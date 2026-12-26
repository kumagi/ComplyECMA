/*---
description: otto global::Test_decodeURIComponent
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
decodeURIComponent(encodeURI("http://example.com/ Nothing happens."))
;
checkEval(decodeURIComponent(encodeURI("http://example.com/ _^#"))
, "http://example.com/ _^#");
checkEval(decodeURIComponent.length === 1, "true");
checkEval(decodeURIComponent.prototype === undefined, "true");

        var global = Function('return this')();
        var abc = Object.getOwnPropertyDescriptor(global, "decodeURIComponent");
        checkEval([ abc.value === global.decodeURIComponent, abc.writable, abc.enumerable, abc.configurable ], "true,true,false,true");
    

;__ce.end(undefined);
