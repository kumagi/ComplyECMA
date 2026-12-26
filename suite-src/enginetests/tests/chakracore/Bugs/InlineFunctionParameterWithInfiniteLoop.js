/*---
description: chakracore Bugs/InlineFunctionParameterWithInfiniteLoop.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
__ce.wantPass = true;
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function bar(o) {if(!o)for(;;);}

function baz(a){}
function foo() {baz(bar({}))};

foo();
foo();

print("pass");


;__ce.end(undefined);
