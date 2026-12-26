/*---
description: chakracore Strings/charAt.js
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
        write(s.charAt(i));
    }
}

function firstChar(obj, showOutput) {
    if (showOutput != false)
        write(">> FirstChar : " + obj);
        
    try {
        write(String.prototype.charAt.call(obj, 0));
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

;__ce.end("AllChars : Hello. Length : 5\nH\ne\nl\nl\no\nAllChars : HelloWorld. Length : 10\nH\ne\nl\nl\no\nW\no\nr\nl\nd\nGot a exception. String.prototype.charAt: 'this' is null or undefined\n>> FirstChar : undefined\nGot a exception. String.prototype.charAt: 'this' is null or undefined\n>> FirstChar : 0\n0\n<< FirstChar.\n>> FirstChar : 1.1\n1\n<< FirstChar.\n>> FirstChar : 10\n1\n<< FirstChar.\n>> FirstChar : Hello\nH\n<< FirstChar.\n>> FirstChar : true\nt\n<< FirstChar.\n>> FirstChar : false\nf\n<< FirstChar.\n>> FirstChar : true\nt\n<< FirstChar.\n>> FirstChar : [object Object]\n[\n<< FirstChar.\n");
