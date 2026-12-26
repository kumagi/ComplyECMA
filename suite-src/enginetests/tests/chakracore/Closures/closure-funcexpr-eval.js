/*---
description: chakracore Closures/closure-funcexpr-eval.js
info: source=chakracore license=MIT rev=
includes: [host.js, chakra.js]
flags: [noStrict]
---*/
//-------------------------------------------------------------------------------------------------------
// Copyright (C) Microsoft. All rights reserved.
// Licensed under the MIT license. See LICENSE.txt file in the project root for full license information.
//-------------------------------------------------------------------------------------------------------

function write(x) { WScript.Echo(x + ""); }

(function f(x) {
    write(f);
    write(x);
    (function () {
        write(f);
        write(x);
        eval('f = "inner f";');
        eval('x = "inner x";');
        write(f);
        write(x);
        eval('var f = "inner f 2";');
        eval('var x = "inner x 2";');
        write(f);
        write(x);
    })();
    write(f);
    write(x);
})('outer x');

var functest;
var vartest = 0;
var value = (function functest(arg) {
    eval('');
    if (arg) return 1;
    vartest = 1;
    functest = function(arg) {
        return 2;
    }; // this line does nothing as 'functest' is ReadOnly here
    return functest(true); // this is therefore tail recursion and returns 1
})(false);
WScript.Echo('vartest = ' + vartest);
WScript.Echo('value = ' + value);

(function (){
    try {
        throw 'hello';
    }
    catch(e) {
        var f = function(){ eval('WScript.Echo(e)') };
    }
    f();
})();

var moobah = function moobah() {
    this.innerfb = function() {
        moobah.x = 'whatever';
    }
    this.innerfb();
    write(moobah.x);
}

moobah();

;__ce.end("function f(x) {\r\n    write(f);\r\n    write(x);\r\n    (function () {\r\n        write(f);\r\n        write(x);\r\n        eval('f = \"inner f\";');\r\n        eval('x = \"inner x\";');\r\n        write(f);\r\n        write(x);\r\n        eval('var f = \"inner f 2\";');\r\n        eval('var x = \"inner x 2\";');\r\n        write(f);\r\n        write(x);\r\n    })();\r\n    write(f);\r\n    write(x);\r\n}\nouter x\nfunction f(x) {\r\n    write(f);\r\n    write(x);\r\n    (function () {\r\n        write(f);\r\n        write(x);\r\n        eval('f = \"inner f\";');\r\n        eval('x = \"inner x\";');\r\n        write(f);\r\n        write(x);\r\n        eval('var f = \"inner f 2\";');\r\n        eval('var x = \"inner x 2\";');\r\n        write(f);\r\n        write(x);\r\n    })();\r\n    write(f);\r\n    write(x);\r\n}\nouter x\nfunction f(x) {\r\n    write(f);\r\n    write(x);\r\n    (function () {\r\n        write(f);\r\n        write(x);\r\n        eval('f = \"inner f\";');\r\n        eval('x = \"inner x\";');\r\n        write(f);\r\n        write(x);\r\n        eval('var f = \"inner f 2\";');\r\n        eval('var x = \"inner x 2\";');\r\n        write(f);\r\n        write(x);\r\n    })();\r\n    write(f);\r\n    write(x);\r\n}\ninner x\ninner f 2\ninner x 2\nfunction f(x) {\r\n    write(f);\r\n    write(x);\r\n    (function () {\r\n        write(f);\r\n        write(x);\r\n        eval('f = \"inner f\";');\r\n        eval('x = \"inner x\";');\r\n        write(f);\r\n        write(x);\r\n        eval('var f = \"inner f 2\";');\r\n        eval('var x = \"inner x 2\";');\r\n        write(f);\r\n        write(x);\r\n    })();\r\n    write(f);\r\n    write(x);\r\n}\ninner x\nvartest = 1\nvalue = 1\nhello\nwhatever\n");
