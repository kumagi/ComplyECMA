/*---
description: chakracore strict/11.this.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(v) { WScript.Echo(v + ""); }

function f() {
    write("this         : " + this);
    write("typeof(this) : " + typeof (this));
    eval('write("this         : " + this);');
    eval('write("typeof(this) : " + typeof (this));');
}

f();
f.call();
f.call(undefined);
f.call(null);
f.call(this);
f.call(10);
f.call(new Number(10));

;__ce.end("this         : [object global]\ntypeof(this) : object\nthis         : [object global]\ntypeof(this) : object\nthis         : [object global]\ntypeof(this) : object\nthis         : [object global]\ntypeof(this) : object\nthis         : [object global]\ntypeof(this) : object\nthis         : [object global]\ntypeof(this) : object\nthis         : [object global]\ntypeof(this) : object\nthis         : [object global]\ntypeof(this) : object\nthis         : [object global]\ntypeof(this) : object\nthis         : [object global]\ntypeof(this) : object\nthis         : 10\ntypeof(this) : object\nthis         : 10\ntypeof(this) : object\nthis         : 10\ntypeof(this) : object\nthis         : 10\ntypeof(this) : object\n");
