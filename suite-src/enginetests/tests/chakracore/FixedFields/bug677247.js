/*---
description: chakracore FixedFields/bug677247.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

// bug around fixed accessor properties

obj = {};
Object.defineProperty(obj, 'prop0', {
        value:
            {
                get x() {
                    try{this;}
                    catch(e){};

                    function bar(arg){
                        WScript.Echo("getter");
                        this.prop1 = 1;
                    }
                    return bar;
                }
            },
        configurable: true
    });

function foo()
{
    new obj.prop0.x(this);
}

foo();
foo();
foo();

;__ce.end("getter\ngetter\ngetter\n");
