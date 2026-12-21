/*---
description: lumen tests::jit_scheduler_active_handler_incoming_work_delivery_parity_case
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function oneDelivery(preempt, depth, payload) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_HANDLER_A, KIND_WORK);
          work.a2[0] = payload;
          var devices = null;
          for (var i = 0; i < depth; i++)
            devices = new Packet(devices, ID_WORKER, KIND_DEVICE);
          handler.v2 = devices;
          var queued = preempt ? null : new Packet(null, ID_WORKER, KIND_DEVICE);
          var task = { seen: null, run: function(p) { this.seen = p; return null; } };
          var target = new TaskControlBlock(null, ID_WORKER, preempt ? 3 : 1,
                                            queued, task);
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, work, handler);
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          scheduler.schedule();
          var delivered = preempt ? task.seen : queued.link;
          return [scheduler.queueCount, current.queue === null, current.state,
                  handler.v1 === work, work.a1, work.link === null,
                  delivered.a1, delivered.id, delivered.link === null,
                  handler.v2 === null ? 0 : 1].join('|');
        }
        oneDelivery(false, 1, 91) + ';' + oneDelivery(true, 2, 92)
        
});

;__ce.end(undefined);
