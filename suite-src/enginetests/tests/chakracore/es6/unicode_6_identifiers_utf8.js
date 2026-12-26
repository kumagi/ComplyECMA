/*---
description: chakracore es6/unicode_6_identifiers_utf8.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

//Simple (<0x10000) valid character for identifier
var \u0069 = 3;
WScript.Echo(i);
WScript.Echo(\u0069);
WScript.Echo(\u{0069});
WScript.Echo(\u{00069});
WScript.Echo(\u{000069});
WScript.Echo(this.i);
WScript.Echo(this.\u0069);
WScript.Echo(this.\u{0069});
WScript.Echo(this.\u{00069});
WScript.Echo(this.\u{000069});
WScript.Echo(this["i"]);
WScript.Echo(this["\u0069"]);
WScript.Echo(this["\u{0069}"]);
WScript.Echo(this["\u{00069}"]);
WScript.Echo(this["\u{000069}"]);
WScript.Echo(eval("\u0069"));
WScript.Echo(eval("\u{0069}"));
WScript.Echo(eval("\u{00069}"));
WScript.Echo(eval("\u{000069}"));
WScript.Echo(eval("\u0069 = i + \u0069;"));
WScript.Echo(eval("\u{0069} = i + \u{0069};"));
WScript.Echo(eval("\u{00069} = i + \u{00069};"));
WScript.Echo(eval("\u{000069} = i + \u{000069};"));

//More complex variations
var 𠮷 = 1;
WScript.Echo(\u{20BB7});
WScript.Echo(\u{020BB7});
WScript.Echo(this.\u{20BB7});
WScript.Echo(this.\u{020BB7});
WScript.Echo(this["\u{20BB7}"]);
WScript.Echo(this["\u{020BB7}"]);
WScript.Echo(eval('\u{20BB7}'));
WScript.Echo(eval('\u{020BB7}'));
WScript.Echo(eval('this.\u{20BB7}'));
WScript.Echo(eval('this.\u{020BB7}'));
WScript.Echo(eval('this["\u{20BB7}"]'));
WScript.Echo(eval('this["\u{020BB7}"]'));

WScript.Echo(eval('\u{20BB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{020BB7}+ \u{20BB7}'));
WScript.Echo(eval('this.\u{20BB7}+ \u{20BB7}'));
WScript.Echo(eval('this.\u{020BB7}+ \u{20BB7}'));
WScript.Echo(eval('this["\u{20BB7}"]+ \u{20BB7}'));
WScript.Echo(eval('this["\u{020BB7}"]+ \u{20BB7}'));

WScript.Echo(this["\uD842\uDFB7"]);
WScript.Echo(this["\u{D842}\uDFB7"]);
WScript.Echo(this["\uD842\u{DFB7}"]);
WScript.Echo(this["\u{D842}\u{DFB7}"]);
WScript.Echo(this["\u{0D842}\uDFB7"]);
WScript.Echo(this["\uD842\u{0DFB7}"]);
WScript.Echo(this["\u{0D842}\u{0DFB7}"]);
WScript.Echo(this["\u{00D842}\uDFB7"]);
WScript.Echo(this["\uD842\u{00DFB7}"]);
WScript.Echo(this["\u{00D842}\u{00DFB7}"]);

WScript.Echo(eval('\uD842\uDFB7'));
WScript.Echo(eval('\u{D842}\uDFB7'));
WScript.Echo(eval('\uD842\u{DFB7}'));
WScript.Echo(eval('\u{D842}\u{DFB7}'));
WScript.Echo(eval('\u{0D842}\uDFB7'));
WScript.Echo(eval('\uD842\u{0DFB7}'));
WScript.Echo(eval('\u{0D842}\u{0DFB7}'));
WScript.Echo(eval('\u{00D842}\uDFB7'));
WScript.Echo(eval('\uD842\u{00DFB7}'));
WScript.Echo(eval('\u{00D842}\u{00DFB7}'));
WScript.Echo(eval('this.\uD842\uDFB7'));
WScript.Echo(eval('this.\u{D842}\uDFB7'));
WScript.Echo(eval('this.\uD842\u{DFB7}'));
WScript.Echo(eval('this.\u{D842}\u{DFB7}'));
WScript.Echo(eval('this.\u{0D842}\uDFB7'));
WScript.Echo(eval('this.\uD842\u{0DFB7}'));
WScript.Echo(eval('this.\u{0D842}\u{0DFB7}'));
WScript.Echo(eval('this.\u{00D842}\uDFB7'));
WScript.Echo(eval('this.\uD842\u{00DFB7}'));
WScript.Echo(eval('this.\u{00D842}\u{00DFB7}'));
WScript.Echo(eval('this["\uD842\uDFB7"]'));
WScript.Echo(eval('this["\u{D842}\uDFB7"]'));
WScript.Echo(eval('this["\uD842\u{DFB7}"]'));
WScript.Echo(eval('this["\u{D842}\u{DFB7}"]'));
WScript.Echo(eval('this["\u{0D842}\uDFB7"]'));
WScript.Echo(eval('this["\uD842\u{0DFB7}"]'));
WScript.Echo(eval('this["\u{0D842}\u{0DFB7}"]'));
WScript.Echo(eval('this["\u{00D842}\uDFB7"]'));
WScript.Echo(eval('this["\uD842\u{00DFB7}"]'));
WScript.Echo(eval('this["\u{00D842}\u{00DFB7}"]'));

WScript.Echo(eval('\u{20BB7} = \uD842\uDFB7+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = \u{D842}\uDFB7+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = \uD842\u{DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = \u{D842}\u{DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = \u{0D842}\uDFB7+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = \uD842\u{0DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = \u{0D842}\u{0DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = \u{00D842}\uDFB7+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = \uD842\u{00DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = \u{00D842}\u{00DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\uD842\uDFB7+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\u{D842}\uDFB7+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\uD842\u{DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\u{D842}\u{DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\u{0D842}\uDFB7+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\uD842\u{0DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\u{0D842}\u{0DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\u{00D842}\uDFB7+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\uD842\u{00DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this.\u{00D842}\u{00DFB7}+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\uD842\uDFB7"]+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\u{D842}\uDFB7"]+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\uD842\u{DFB7}"]+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\u{D842}\u{DFB7}"]+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\u{0D842}\uDFB7"]+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\uD842\u{0DFB7}"]+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\u{0D842}\u{0DFB7}"]+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\u{00D842}\uDFB7"]+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\uD842\u{00DFB7}"]+ \u{20BB7}'));
WScript.Echo(eval('\u{20BB7} = this["\u{00D842}\u{00DFB7}"]+ \u{20BB7}'));

try{
	eval("FOR4 : for(var i=1;i<2;i++){FOR4NESTED : for(var j=1;j<2;j++) { continue\u2029FOR4; } while(0);}");
	if (j!==2) {
		$ERROR('#4: Since LineTerminator(U-2029) between continue and Identifier not allowed continue evaluates without label');
	}
} catch(e){
	$ERROR('#4.1: eval("FOR4 : for(var i=1;i<2;i++){FOR4NESTED : for(var j=1;j<2;j++) { continue\\u2029FOR4; } while(0);}"); does not lead to throwing exception');
}


//Some interesting cases
var _\u{20BB7} = 'a';
eval("WScript.Echo(_\u{20BB7})");
var _\u0524 = 'a';
eval("WScript.Echo(_\u0524)");
var $\u{20BB7} = 'b';
eval("WScript.Echo($\u{20BB7})");
var $\u0524 = 'b';
eval("WScript.Echo($\u0524)");

var $00xxx\u0069\u0524\u{20BB7} = 'c';
WScript.Echo(eval('$00xxxi\u0524\u{D842}\uDFB7'));

//These 2 are valid
//  WScript.Echo(\u2e2f);
//  WScript.Echo(_\u2e2f);


var ℘abc = null;
// This one should throw
var \u4e3d = 5;

;__ce.end("3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n3\n6\n12\n24\n48\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n2\n2\n2\n2\n2\n2\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n1\n2\n4\n8\n16\n32\n64\n128\n256\n512\n1024\n2048\n4096\n8192\n16384\n32768\n65536\n131072\n262144\n524288\n1048576\n2097152\n4194304\n8388608\n16777216\n33554432\n67108864\n134217728\n268435456\n536870912\n1073741824\na\na\nb\nb\nc\n");
