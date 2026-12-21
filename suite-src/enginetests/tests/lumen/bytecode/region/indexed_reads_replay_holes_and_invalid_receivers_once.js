/*---
description: lumen bytecode::region::tests::indexed_reads_replay_holes_and_invalid_receivers_once
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var visits=0;
        function Box(a,b){this.a=a;this.b=b}
        function invoke(fn){return fn()}
        function select(rows,i){++visits;return rows[i].a.b+rows[0].b}
        function query(i){
            var make=invoke(function(){return function(x){return new Box(new Box(1,x),3)}});
            var rows=new Array(3);
            rows[0]=make(4);
            rows[2]=make(8);
            return select(rows,i)
        }
        for(var j=0;j<60;j++)query(2);
        query(0)
;

        var caught=0;
        for(var i of [1,3,-1,0.5])try{query(i)}catch(e){if(e instanceof TypeError)++caught}
        var coercions=0;
        var value=query({valueOf:function(){++coercions;return 2},toString:function(){return this.valueOf()}});
        checkEval([visits,caught,coercions,value].join("/"), "66/4/1/11");
        

;__ce.end(undefined);
