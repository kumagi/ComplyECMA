/*---
description: otto regexp::TestRegExp
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            [
                /abc/.toString(),
                /abc/gim.toString(),
                ""+/abc/gi.toString(),
                new RegExp("1(\\d+)").toString(),
            ];
;

            checkEval([
                new RegExp("abc").exec("123abc456"),
                null === new RegExp("xyzzy").exec("123abc456"),
                new RegExp("1(\\d+)").exec("123abc456"),
                new RegExp("xyzzy").test("123abc456"),
                new RegExp("1(\\d+)").test("123abc456"),
                new RegExp("abc").exec("123abc456"),
            ], "abc,true,123,23,false,true,abc");
        
checkEval(new RegExp("abc").toString(), "/abc/");
checkEval(new RegExp("abc", "g").toString(), "/abc/g");
checkEval(new RegExp("abc", "mig").toString(), "/abc/gim");
checkEval(/(a)?/.exec('b'), ",");
checkEval(/(a)?(b)?/.exec('b'), "b,,b");
checkEval(/\u0041/.source, "\\u0041");
checkEval(/\a/.source, "\\a");
checkEval(/\;/.source, "\\;");
checkEval(/a\a/.source, "a\\a");
checkEval(/,\;/.source, ",\\;");
checkEval(/ \ /.source, " \\ ");
checkEval(eval("/abc/").source, "abc");
checkEval(eval("/#/").source, "#");
checkEval(eval("/X/").source, "X");
checkEval(eval("/\#/").source == "\#", "true");
checkEval('0x' + '0058', "0x0058");
checkEval('\\' + '0x' + '0058', "\\0x0058");
abc = '\\' + String.fromCharCode('0x' + '0058'); checkEval(eval('/' + abc + '/').source, "\\X");
abc = '\\' + String.fromCharCode('0x0058'); checkEval(eval('/' + abc + '/').source == "\\\u0058", "true");
abc = '\\' + String.fromCharCode('0x0023'); checkEval(eval('/' + abc + '/').source == "\\\u0023", "true");
abc = '\\' + String.fromCharCode('0x0078'); checkEval(eval('/' + abc + '/').source == "\\\u0078", "true");

            var abc = Object.getOwnPropertyDescriptor(RegExp, "prototype");
            checkEval([   [ typeof RegExp.prototype ],
                [ abc.writable, abc.enumerable, abc.configurable ] ], "object,false,false,false");
        

;__ce.end(undefined);
