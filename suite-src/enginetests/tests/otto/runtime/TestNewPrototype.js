/*---
description: otto runtime::TestNewPrototype
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            abc = { 'xyzzy': 'Nothing happens.' }
            function Xyzzy(){}
            Xyzzy.prototype = abc;
            checkEval((new Xyzzy()).xyzzy, "Nothing happens.");
        

;__ce.end(undefined);
