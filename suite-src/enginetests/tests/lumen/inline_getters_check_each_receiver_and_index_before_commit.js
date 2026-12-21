/*---
description: lumen inline_getters_check_each_receiver_and_index_before_commit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function Inner(a){this.items=a;}
        Inner.prototype.size=function(){return this.items.length;};
        Inner.prototype.at=function(i){return this.items[i];};
        function Outer(inner){this.inner=inner;}
        Outer.prototype.size=function(){return this.inner.size();};
        Outer.prototype.at=function(i){return this.inner.at(i);};
        function show(o){
            var result='';
            for(var i=0;i<o.size();i++) result+=o.at(i);
            return result;
        }
        function read(o,i){return o.at(i);}
        var a=[1,2,3], inner=new Inner(a), o=new Outer(inner), out=[], hits=0;
        for(var i=0;i<80;i++){show(o);read(o,0);}
        out.push(show(o),read(o,{valueOf(){hits++;return 1;}}));
        a.push(4);
        a['1.5']='f';
        out.push(show(o),read(o,1.5),read(o,50));
        Object.defineProperty(a,2,{get(){hits++;return 7;}});
        out.push(show(o),read(o,2));
        Inner.prototype.at=function(i){hits++;return i+5;};
        out.push(show(o),read(o,1));
        Object.defineProperty(o,'inner',{get(){hits++;return inner;}});
        out.push(show(o),hits);
        checkEval(out.join('|'), "123||1234|f||1274|7|5678|6|5678|20");
    

;__ce.end(undefined);
