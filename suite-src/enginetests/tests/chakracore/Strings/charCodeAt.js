/*---
description: chakracore Strings/charCodeAt.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------


function write(v) { WScript.Echo(v + ""); }

function allChars(s, len) {
    write("AllChars : " + s + ". Length : " + len);
    for (var i=0; i<len; ++i) {
        write(s.charCodeAt(i));
    }
}

function firstChar(obj, showOutput) {
    if (showOutput != false)
        write(">> FirstChar : " + obj);
        
    try {
        write(String.prototype.charCodeAt.call(obj, 0));
    } catch (e) {
        write("Got a exception. " + e.message);
        return;
    }
    
    if (showOutput != false)
        write("<< FirstChar.");
}

allChars("Hello", 5);
allChars("Hello" + "World", 10);

var objs = [ /*null,*/ undefined, 0, 1.1, new Number(10), new String("Hello"), 
             true, false, new Boolean(true), new Object() ];
 
firstChar(null, false);

for (var i=0; i<objs.length; ++i) {
    firstChar(objs[i]);
}

;__ce.end("AllChars : Hello. Length : 5\n72\n101\n108\n108\n111\nAllChars : HelloWorld. Length : 10\n72\n101\n108\n108\n111\n87\n111\n114\n108\n100\nGot a exception. String.prototype.charCodeAt: 'this' is null or undefined\n>> FirstChar : undefined\nGot a exception. String.prototype.charCodeAt: 'this' is null or undefined\n>> FirstChar : 0\n48\n<< FirstChar.\n>> FirstChar : 1.1\n49\n<< FirstChar.\n>> FirstChar : 10\n49\n<< FirstChar.\n>> FirstChar : Hello\n72\n<< FirstChar.\n>> FirstChar : true\n116\n<< FirstChar.\n>> FirstChar : false\n102\n<< FirstChar.\n>> FirstChar : true\n116\n<< FirstChar.\n>> FirstChar : [object Object]\n91\n<< FirstChar.\n");
