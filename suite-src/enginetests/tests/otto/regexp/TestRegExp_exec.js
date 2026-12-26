/*---
description: otto regexp::TestRegExp_exec
info: source=otto license=MIT rev=1c0d1baa
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var exec = RegExp.prototype.exec;
            exec("Xyzzy");
        
});
});

testCase(1, function () {

            abc = /./g;
            def = '123456';
            ghi = 0;
            while (ghi < 100 && abc.exec(def) !== null) {
                ghi += 1;
            }
            [ ghi, def.length, ghi == def.length ];
;

            abc = /[abc](\d)?/g;
            def = 'a0 b c1 d3';
            ghi = 0;
            lastIndex = 0;
            while (ghi < 100 && abc.exec(def) !== null) {
                lastIndex = abc.lastIndex;
                ghi += 1;

            }
            checkEval([ ghi, lastIndex ], "3,7");
        

            abc = /(\d)?(s)/g;
            def = 's';
            ghi = abc.exec(def);
            checkEval([ ghi[1] === undefined, ghi[2] === 's' ], "true,true");
        

            abc = /(\d)?(s)/g;
            def = '%s';
            abc.lastIndex = 1;
            ghi = abc.exec(def);
            checkEval([ ghi[1] === undefined, ghi[2] === 's' ], "true,true");
        

            var abc = /[abc](\d)?/.exec("a0 b c1 d3");
            checkEval([ abc.length, abc.input, abc.index, abc ], "2,a0 b c1 d3,0,a0,0");
        

            var abc = /\w{3}\d?/.exec("CE\uFFFFL\uFFDDbox127");
            checkEval([ abc.input.length, abc.length, abc.input, abc.index, abc ], "11,1,CE￿L￝box127,5,box1");
        

        var abc = /\w{3}\d?/.exec("CE😋box127");
        checkEval([ abc.input.length, abc.length, abc.input, abc.index, abc ], "10,1,CE\ud83d\ude0bbox127,4,box1");
    
checkEval(RegExp.prototype.exec.length, "1");
checkEval(RegExp.prototype.exec.prototype, "undefined");
});

;__ce.end(undefined);
