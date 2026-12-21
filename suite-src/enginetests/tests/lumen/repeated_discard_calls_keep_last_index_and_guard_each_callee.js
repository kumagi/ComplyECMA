/*---
description: lumen repeated_discard_calls_keep_last_index_and_guard_each_callee
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function make() {
            var re=/([a-z])/g, alias=re, s=['abcd','efgh'], trace='';
            function one(){for(var k=0;k<2;k++){re.exec(s[k]);}}
            function two(){for(var k=0;k<1;k++){alias.exec('xyz');}}
            function repeat(){for(var n=0;n<7;n++){one();two();}return n;}
            for(var j=0;j<45;j++) {
                if(j===15) alias=/x/y;
                if(j===20) alias.lastIndex=1;
                if(j===25) s[1]='q';
                if(j===30) two=function(){trace+='!';re.lastIndex=0;};
                if(j===40) Object.defineProperty(s,0,{get:function(){trace+='?';return 'abc';}});
                trace+=[repeat(),re.lastIndex,alias.lastIndex,RegExp.$1,RegExp.input].join('/');
            }
            return trace;
        }
        checkEval(make(), "7/3/3/z/xyz7/1/1/x/xyz7/0/0/g/efgh7/3/3/z/xyz7/1/1/x/xyz7/0/0/g/efgh7/3/3/z/xyz7/1/1/x/xyz7/0/0/g/efgh7/3/3/z/xyz7/1/1/x/xyz7/0/0/g/efgh7/3/3/z/xyz7/1/1/x/xyz7/0/0/g/efgh7/4/1//xyz7/3/0/g/efgh7/2/1//xyz7/1/0/e/efgh7/0/1//xyz7/4/0/h/efgh7/3/1//xyz7/2/0/f/efgh7/1/1//xyz7/0/0/d/abcd7/0/1//xyz7/0/0/a/abcd7/0/1//xyz7/0/0/a/abcd7/0/1//xyz7/0/1/a/abcd7/0/1/a/abcd7/0/1/a/abcd7/0/1/a/abcd7/0/1/a/abcd7/0/1/a/abcd7/0/1/a/abcd7/0/1/a/abcd7/0/1/a/abcd7/0/1/a/abcd7/0/1/a/abc7/0/1/a/abc7/0/1/a/abc7/0/1/a/abc7/0/1/a/abc");
    

;__ce.end(undefined);
