/*---
description: lumen jit::x64::array_loop::nested::character_table_and_deopt
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

    function fold(s,b,map,n) {
        var v=0,i=0;
        while(i<n){
            var x=map[s.charCodeAt(i)];
            v=((v<<3)^x)&65535;
            b[this.used++]=v;
            ++i;
        }
        return [this.used,v,b.join()].join(';');
    }
    var map=[], r={used:0,fold:fold};
    for(var j=32;j<127;++j)map[j]=j+1;
;

    if(r.fold('abc',[],map,3)!=='3;7164;98,883,7164')throw 1;
;
checkEval((0, eval)("\n    r.used=0;\n    if(r.fold('a\\u0001',[],map,2)!=='2;784;98,784')throw 2;\n    r.used=0;\n    if(r.fold('aé',[],map,2)!=='2;784;98,784')throw 3;\n    var calls=0, old=String.prototype.charCodeAt;\n    String.prototype.charCodeAt=function(i){++calls;return old.call(this,i)+1};\n    r.used=0;\n    if(r.fold('abc',[],map,3)!=='3;7045;99,892,7045'||calls!==3)throw 4;\n "), "undefined");

;__ce.end(undefined);
