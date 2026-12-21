/*---
description: lumen tests::jit_scheduler_active_handler_incoming_suspend_replays_bounds_and_guards
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active Handler incoming replay: ' + message;
        }
        function oneIncoming(kind, v1, v2) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var packet = new Packet(null, ID_HANDLER_A, kind);
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, packet, handler);
          handler.v1 = v1;
          handler.v2 = v2;
          scheduler.blocks[ID_HANDLER_A] = current;
          scheduler.list = current;
          return [scheduler, handler, current, packet];
        }

        // Lists just beyond the unrolled subsets must replay Packet.addTo's full scan once.
        var d3 = new Packet(null, ID_WORKER, KIND_DEVICE);
        var d2 = new Packet(d3, ID_WORKER, KIND_DEVICE);
        var d1 = new Packet(d2, ID_WORKER, KIND_DEVICE);
        var longDevice = oneIncoming(KIND_DEVICE, null, d1);
        longDevice[0].schedule();
        check(d1.link === d2 && d2.link === d3 && d3.link === longDevice[3] &&
              longDevice[3].link === null, 'DEVICE length-three replay');

        var w2 = new Packet(null, ID_HANDLER_A, KIND_WORK);
        var w1 = new Packet(w2, ID_HANDLER_A, KIND_WORK);
        var longWork = oneIncoming(KIND_WORK, w1, null);
        longWork[0].schedule();
        check(w1.link === w2 && w2.link === longWork[3] &&
              longWork[3].link === null, 'WORK length-two replay');

        // An observable kind access declines before Active/Handler writes, then generic replay
        // performs the getter exactly once after TaskControlBlock.run's dequeue/state prefix.
        var kindCase = oneIncoming(KIND_DEVICE, null, null), kindGets = 0;
        Object.defineProperty(kindCase[3], 'kind', {
          get: function() {
            kindGets++;
            check(kindCase[2].queue === null && kindCase[2].state === STATE_RUNNING &&
                  kindCase[0].currentId === ID_HANDLER_A && kindCase[1].v2 === null,
                  'kind getter checkpoint');
            return KIND_DEVICE;
          }, configurable: true
        });
        kindCase[0].schedule();
        check(kindGets === 1 && kindCase[1].v2 === kindCase[3], 'kind getter once');

        var originalAdd = Packet.prototype.addTo, addHits = 0;
        Packet.prototype.addTo = function(queue) {
          addHits++;
          return originalAdd.call(this, queue);
        };
        var addCase = oneIncoming(KIND_DEVICE, null, null);
        addCase[0].schedule();
        Packet.prototype.addTo = originalAdd;
        check(addHits === 1 && addCase[1].v2 === addCase[3], 'addTo replacement once');

        var originalSuspend = Scheduler.prototype.suspendCurrent, suspendHits = 0;
        Scheduler.prototype.suspendCurrent = function() {
          suspendHits++;
          return originalSuspend.call(this);
        };
        var suspendCase = oneIncoming(KIND_DEVICE, null, null);
        suspendCase[0].schedule();
        Scheduler.prototype.suspendCurrent = originalSuspend;
        check(suspendHits === 1 && suspendCase[2].state === STATE_SUSPENDED,
              'suspend replacement once');

        var originalMark = TaskControlBlock.prototype.markAsSuspended, markHits = 0;
        TaskControlBlock.prototype.markAsSuspended = function() {
          markHits++;
          return originalMark.call(this);
        };
        var markCase = oneIncoming(KIND_DEVICE, null, null);
        markCase[0].schedule();
        TaskControlBlock.prototype.markAsSuspended = originalMark;
        check(markHits === 1 && markCase[1].v2 === markCase[3] &&
              markCase[2].state === STATE_SUSPENDED, 'mark replacement once');

        var schedulerCase = oneIncoming(KIND_DEVICE, null, null), schedulerGets = 0;
        var storedScheduler = schedulerCase[0];
        Object.defineProperty(schedulerCase[1], 'scheduler', {
          get: function() { schedulerGets++; return storedScheduler; }, configurable: true
        });
        schedulerCase[0].schedule();
        check(schedulerGets === 1 && schedulerCase[1].v2 === schedulerCase[3],
              'Handler.scheduler accessor once');

        // Non-numeric KIND_WORK forces generic loose-equality coercion exactly once.
        var oldKindWork = KIND_WORK, nameHits = 0;
        KIND_WORK = { valueOf: function() { nameHits++; return oldKindWork; } };
        var nameCase = oneIncoming(oldKindWork, null, null);
        nameCase[0].schedule();
        KIND_WORK = oldKindWork;
        check(nameHits === 1 && nameCase[1].v1 === nameCase[3] &&
              nameCase[1].v2 === null, 'KIND_WORK coercion replay');

        // P already present as the selected list head is a valid but uncommon source-order
        // alias. Ordinary addTo creates the self-link; the direct transaction must decline.
        var alias = oneIncoming(KIND_DEVICE, null, null);
        alias[1].v2 = alias[3];
        alias[0].schedule();
        check(alias[1].v2 === alias[3] && alias[3].link === alias[3] &&
              alias[2].state === STATE_SUSPENDED, 'P equals v2 replay');
        'ok'
        
});

;__ce.end(undefined);
