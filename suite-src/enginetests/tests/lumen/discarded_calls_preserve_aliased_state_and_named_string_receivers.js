/*---
description: lumen discarded_calls_preserve_aliased_state_and_named_string_receivers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var r=/(a)/g, alias=r, s='aba', inputs=['a1','x2','a3','a4'],sep=/(b)/;
        function run() {
            var i;
            for(i=0;i<4;i++){
                r.exec(inputs[i]);
                s.replace(alias,'');
                alias.exec(s);
                s.split(sep);
                /x(\d)/.exec(inputs[i]);
            }
            return [i,r.lastIndex,alias.lastIndex,RegExp.input,RegExp.lastMatch,RegExp.$1];
        }
        var out=[run(),run()];
        alias=/(b)/y;
        s='baa';
        out.push(run(),run());
        inputs[3]='x5';
        out.push(run());
        var calls=0;
        Object.defineProperty(sep,Symbol.split,{get(){calls++;return function(){return []}}});
        out.push(run(),calls);
        function indirect(){
            for(var i=0;i<4;i++) s.match(inputs[i]);
            return RegExp.lastMatch;
        }
        inputs=[/a/,/b/,/a/,/aa/];
        out.push(indirect(),indirect());
        checkEval(out.join('/'), "4,1,1,aba,b,b/4,1,1,aba,b,b/4,0,0,baa,b,b/4,0,0,baa,b,b/4,0,0,x5,x5,5/4,0,0,x5,x5,5/4/aa/aa");
    

;__ce.end(undefined);
