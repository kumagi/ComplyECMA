/*---
description: lumen tests::jit_scheduler_active_inline_null_materialization_preserves_stale_owner_aliases
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var HELD=4,SUSPENDED=2,SR=3,RUNNING=0,RUNNABLE=1;
             function Task(next){this.next=next;this.last=-2}
             Task.prototype.run=function(packet){this.last=packet==null?-1:packet.id;return this.next};
             function Tcb(link,state,queue,task,id){
               this.link=link;this.state=state;this.queue=queue;this.task=task;this.id=id
             }
             Tcb.prototype.held=function(){return (this.state&HELD)!=0||(this.state==SUSPENDED)};
             Tcb.prototype.run=function(){
               if(this.state==SR){
                 var packet=this.queue;this.queue=packet.link;
                 if(this.queue==null)this.state=RUNNING;else this.state=RUNNABLE
               }else packet=null;
               return this.task.run(packet)
             };
             function Scheduler(list){this.list=list;this.current=null;this.currentId=-1}
             Scheduler.prototype.schedule=function(){
               this.current=this.list;
               while(this.current!=null){
                 if(this.current.held())this.current=this.current.link;
                 else{this.currentId=this.current.id;this.current=this.current.run()}
               }
             };
             var tailTask=new Task(null),tail=new Tcb(null,RUNNING,null,tailTask,2);
             var aliasTask=new Task(tail),alias=new Tcb(null,SR,null,aliasTask,1);
             alias.queue=alias;
             var s=new Scheduler(alias);
             for(var i=0;i<600;i++){
               alias.state=SR;alias.queue=alias;aliasTask.next=tail;
               tail.state=RUNNING;tailTask.next=null;s.schedule()
             }
             var aliasResult=[aliasTask.last,tailTask.last,s.currentId,s.current===null];
             var loneTask=new Task(tail),lone=new Tcb(null,SR,{link:null,id:17},loneTask,3);
             tail.state=RUNNING;tailTask.next=null;s.list=lone;s.schedule();
             var lastOwnerResult=[loneTask.last,tailTask.last,lone.state,s.currentId,s.current===null];
             checkEval([aliasResult,lastOwnerResult].flat().join('|'), "1|-1|2|true|17|-1|0|2|true");

;__ce.end(undefined);
