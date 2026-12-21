/*---
description: lumen jit::kernels::graph::tests::persistent_records_reject_existing_alias_and_changed_prototype
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

    function Entry(x,prev){this.x=x;this.prev=prev}
    function History(){this.head=new Entry(-1,null)}
    History.prototype.add=function(x){
        this.head=new Entry(x,this.head);
        this.head.extra=this.head.prev;
    };
    var history=new History(), rounds=2, alias=null, r=null;
    function compute(){
        for(var j=0;j<rounds;j++)history.add(j);
    }
    for(var warm=0;warm<40;warm++)compute();
    history=new History();
;
alias=history.head
;
checkEval(alias=null, "null");
Object.defineProperty(Entry.prototype,'extra',{set:function(x){this.x=99}})
;
compute();checkEval(history.head.x, "99");

;__ce.end(undefined);
