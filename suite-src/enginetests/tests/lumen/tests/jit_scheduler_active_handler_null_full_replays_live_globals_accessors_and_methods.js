/*---
description: lumen tests::jit_scheduler_active_handler_null_full_replays_live_globals_accessors_and_methods
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'handler null guards: ' + message;
        }
        function oneDelivery(count, payload) {
          var scheduler = new Scheduler();
          var handler = new HandlerTask(scheduler);
          var work = new Packet(null, ID_WORKER, KIND_WORK);
          work.a1 = count;
          work.a2[count] = payload;
          var packet = new Packet(null, ID_WORKER, KIND_DEVICE);
          var target = new TaskControlBlock(null, ID_WORKER, 3, null, {
            run: function() { throw 'held target ran'; }
          });
          target.state = target.state | STATE_HELD;
          var current = new TaskControlBlock(null, ID_HANDLER_A, 2, null, handler);
          current.state = STATE_RUNNING;
          scheduler.blocks[ID_WORKER] = target;
          scheduler.blocks[ID_HANDLER_A] = null;
          scheduler.list = current;
          handler.v1 = work;
          handler.v2 = packet;
          return {
            scheduler: scheduler, handler: handler, work: work, packet: packet,
            current: current, target: target, payload: payload
          };
        }

        // DATA_SIZE is guarded live. An exact changed integer selects completion; a fractional
        // value declines the stitch and executes the original numeric comparison/delivery.
        var oldDataSize = DATA_SIZE;
        var changedSize = oneDelivery(1, 83);
        DATA_SIZE = 1;
        changedSize.scheduler.schedule();
        DATA_SIZE = oldDataSize;
        check(changedSize.target.queue === changedSize.work &&
              changedSize.handler.v1 === null && changedSize.handler.v2 === changedSize.packet,
              'changed integer DATA_SIZE');

        var fractional = oneDelivery(1, 84);
        DATA_SIZE = 4.5;
        fractional.scheduler.schedule();
        DATA_SIZE = oldDataSize;
        check(fractional.target.queue === fractional.packet &&
              fractional.handler.v2 === null && fractional.work.a1 === 2 &&
              fractional.packet.a1 === 84, 'fractional DATA_SIZE replay');

        // Accessor shapes must fall back before the stitch writes anything. Original Handler
        // source order performs three v2 gets and one set for a delivery.
        var v2Case = oneDelivery(1, 85), storedV2 = v2Case.packet;
        var v2Gets = 0, v2Sets = 0;
        Object.defineProperty(v2Case.handler, 'v2', {
          get: function() { v2Gets++; return storedV2; },
          set: function(value) { v2Sets++; storedV2 = value; }, configurable: true
        });
        v2Case.scheduler.schedule();
        check(v2Gets === 3 && v2Sets === 1 && storedV2 === null &&
              v2Case.packet.a1 === 85, 'v2 accessor replay once');

        var a1Case = oneDelivery(1, 86), storedA1 = 1;
        var a1Gets = 0, a1Sets = 0;
        Object.defineProperty(a1Case.work, 'a1', {
          get: function() { a1Gets++; return storedA1; },
          set: function(value) { a1Sets++; storedA1 = value; }, configurable: true
        });
        a1Case.scheduler.schedule();
        check(a1Gets === 1 && a1Sets === 1 && storedA1 === 2 &&
              a1Case.packet.a1 === 86, 'a1 accessor replay once');

        var schedulerCase = oneDelivery(1, 87), schedulerGets = 0;
        var storedScheduler = schedulerCase.scheduler;
        Object.defineProperty(schedulerCase.handler, 'scheduler', {
          get: function() { schedulerGets++; return storedScheduler; }, configurable: true
        });
        schedulerCase.scheduler.schedule();
        check(schedulerGets === 1 && schedulerCase.packet.a1 === 87,
              'scheduler accessor replay once');

        // Changed task and nested scheduler methods are resolved in original order, once, and
        // see the same pre-call state as the interpreter path.
        var originalRun = HandlerTask.prototype.run, runHits = 0;
        HandlerTask.prototype.run = function(packet) {
          runHits++;
          return originalRun.call(this, packet);
        };
        var runCase = oneDelivery(1, 88);
        runCase.scheduler.schedule();
        HandlerTask.prototype.run = originalRun;
        check(runHits === 1 && runCase.packet.a1 === 88, 'run method replay once');

        var originalQueue = Scheduler.prototype.queue, queueHits = 0;
        var queueCase = oneDelivery(1, 89), queueSawWrites = false;
        Scheduler.prototype.queue = function(packet) {
          queueHits++;
          queueSawWrites = queueCase.handler.v2 === null &&
                           queueCase.work.a1 === 2 && packet.a1 === 89 &&
                           this.queueCount === 0;
          return originalQueue.call(this, packet);
        };
        queueCase.scheduler.schedule();
        Scheduler.prototype.queue = originalQueue;
        check(queueHits === 1 && queueSawWrites, 'queue method replay once');

        // Handler.scheduler may name a different Scheduler. Equality failure must occur before
        // delivery writes, then ordinary execution mutates only that foreign receiver.
        var foreignCase = oneDelivery(1, 90), foreign = new Scheduler();
        foreign.blocks[ID_WORKER] = foreignCase.target;
        foreign.currentTcb = foreignCase.current;
        foreign.currentId = 99;
        foreignCase.handler.scheduler = foreign;
        foreignCase.scheduler.schedule();
        check(foreign.queueCount === 1 && foreignCase.scheduler.queueCount === 0 &&
              foreignCase.packet.id === 99 && foreignCase.packet.a1 === 90,
              'foreign scheduler receiver');
        check(foreignCase.target.queue === foreignCase.packet &&
              foreignCase.handler.v2 === null && foreignCase.work.a1 === 2,
              'foreign scheduler writes once');
        'ok'
        
});

;__ce.end(undefined);
