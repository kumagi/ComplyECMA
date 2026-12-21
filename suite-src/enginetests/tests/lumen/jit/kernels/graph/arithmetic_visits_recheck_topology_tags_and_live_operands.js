/*---
description: lumen jit::kernels::graph::tests::arithmetic_visits_recheck_topology_tags_and_live_operands
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var policy={forward:1}, calls=0;
        function Cell(x){this.x=x}
        function Link(a,b,d){this.a=a;this.b=b;this.dir=d}
        Link.prototype.apply=function(){
            if(this.dir===policy.forward){this.b.x=this.a.x+this.b.x}
            else{this.a.x=this.b.x/this.a.x}
        };
        function Sum(a,b){this.a=a;this.b=b}
        Sum.prototype.apply=function(){this.a.x=this.a.x+this.b.x};
        function Sheet(){this.rows=new Array()}
        Sheet.prototype.run=function(){
            for(var i=0;i<this.rows.length;i++){var row=this.rows[i];row.apply()}
        };
        function compute(n,mode){
            var sheet=new Sheet(),a=new Cell(1),b=new Cell(2),c=new Cell(3);
            var first=new Link(a,b,1),second=new Sum(c,b);
            sheet.rows.push(first);sheet.rows.push(second);
            for(var j=0;j<n;j++){
                sheet.run();
                if(j==1){
                    if(mode==1)first.b=c;
                    if(mode==2)sheet.rows[0]=second;
                    if(mode==3)first.dir=0;
                    if(mode==4)sheet.rows.push(new Sum(a,c));
                    if(mode==5)first.a=null;
                }
            }
            return a.x+b.x+c.x
        }
        for(var warm=0;warm<150;warm++)compute(5,0)
;
try{compute(4,5)}catch(e){e.name}
;
Sum.prototype.apply=function(){calls++;this.a.x=9}
;
compute(5,0);checkEval(calls, "5");

;__ce.end(undefined);
