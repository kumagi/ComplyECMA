/*---
description: lumen tests::jit_scheduler_active_worker_packet_preserves_source_order_on_throws
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active worker packet throws: ' + message;
        }
        function oneWorker(link, v2) {
          var scheduler = new Scheduler();
          var task = new WorkerTask(scheduler, ID_HANDLER_A, v2);
          var packet = new Packet(link, ID_WORKER, KIND_WORK);
          var worker = new TaskControlBlock(
              null, ID_WORKER, 1000, packet, task);
          var target = new TaskControlBlock(
              null, ID_HANDLER_B, 2000, null, new HandlerTask(scheduler));
          target.state = STATE_SUSPENDED | STATE_HELD;
          for (var id = 0; id < NUMBER_OF_IDS; id++) scheduler.blocks[id] = target;
          scheduler.blocks[ID_WORKER] = worker;
          scheduler.list = worker;
          return {
            scheduler: scheduler,
            task: task,
            worker: worker,
            target: target,
            packet: packet
          };
        }

        // The third dense write throws after v1/id/a1 and three v2 updates. Earlier element writes
        // and TCB.run's dequeue must survive, but Scheduler.queue must not have begun.
        var elementThrow = oneWorker(null, 0);
        var elementSets = 0;
        Object.defineProperty(elementThrow.packet.a2, '2', {
          configurable: true,
          set: function(value) { elementSets++; throw 'element boom'; }
        });
        var elementError = '';
        try { elementThrow.scheduler.schedule(); } catch (e) { elementError = e; }
        check(elementError === 'element boom' && elementSets === 1,
              'element setter throws once');
        check(elementThrow.worker.queue === null &&
              elementThrow.worker.state === STATE_RUNNING,
              'element throw source dequeue');
        check(elementThrow.task.v1 === ID_HANDLER_B && elementThrow.task.v2 === 3,
              'element throw Worker numerics');
        check(elementThrow.packet.id === ID_HANDLER_B && elementThrow.packet.a1 === 0 &&
              elementThrow.packet.a2[0] === 1 && elementThrow.packet.a2[1] === 2 &&
              Object.hasOwn(elementThrow.packet.a2, 2) &&
              !Object.hasOwn(elementThrow.packet.a2, 3),
              'element throw partial payload');
        check(elementThrow.scheduler.queueCount === 0 &&
              elementThrow.target.queue === null &&
              elementThrow.scheduler.currentTcb === elementThrow.worker,
              'element throw stops before queue');

        // scheduler is read only after the complete Worker loop. Its getter observes all Worker
        // effects and throws before queue(), while packet.link and the dequeued successor coexist.
        var successor = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        successor.a1 = 91;
        var schedulerThrow = oneWorker(successor, 0);
        var schedulerGets = 0;
        Object.defineProperty(schedulerThrow.task, 'scheduler', {
          configurable: true,
          get: function() { schedulerGets++; throw 'scheduler boom'; }
        });
        var schedulerError = '';
        try { schedulerThrow.scheduler.schedule(); } catch (e) { schedulerError = e; }
        check(schedulerError === 'scheduler boom' && schedulerGets === 1,
              'scheduler getter throws once');
        check(schedulerThrow.worker.queue === successor &&
              schedulerThrow.worker.state === STATE_RUNNABLE &&
              schedulerThrow.packet.link === successor && successor.a1 === 91,
              'scheduler throw preserves successor owners');
        check(schedulerThrow.task.v1 === ID_HANDLER_B && schedulerThrow.task.v2 === 4 &&
              schedulerThrow.packet.id === ID_HANDLER_B &&
              schedulerThrow.packet.a2.join(',') === '1,2,3,4',
              'scheduler throw preserves Worker writes');
        check(schedulerThrow.scheduler.queueCount === 0 &&
              schedulerThrow.scheduler.currentTcb === schedulerThrow.worker,
              'scheduler throw stops before queue');

        // A current-priority getter runs after queueCount, packet rewrites, target publication,
        // and markAsRunnable. Throwing here must preserve all those effects exactly once while
        // leaving Scheduler.currentTcb on the source TCB.
        var priorityThrow = oneWorker(null, 0);
        var priorityGets = 0;
        Object.defineProperty(priorityThrow.worker, 'priority', {
          configurable: true,
          get: function() { priorityGets++; throw 'priority boom'; }
        });
        var priorityError = '';
        try { priorityThrow.scheduler.schedule(); } catch (e) { priorityError = e; }
        check(priorityError === 'priority boom' && priorityGets === 1,
              'priority getter throws once');
        check(priorityThrow.task.v1 === ID_HANDLER_B && priorityThrow.task.v2 === 4 &&
              priorityThrow.worker.queue === null &&
              priorityThrow.worker.state === STATE_RUNNING,
              'priority throw Worker effects');
        check(priorityThrow.scheduler.queueCount === 1 &&
              priorityThrow.packet.link === null &&
              priorityThrow.packet.id === ID_WORKER,
              'priority throw queue prefix');
        check(priorityThrow.target.queue === priorityThrow.packet &&
              priorityThrow.target.state ===
                  (STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE) &&
              priorityThrow.scheduler.currentTcb === priorityThrow.worker,
              'priority throw target effects');

        // The outer assignment is later than WorkerTask.run and Scheduler.queue. A setter that
        // rejects the preempting target must see the initial source assignment first and retain
        // the old current value after every preceding effect has committed.
        var currentThrow = oneWorker(null, 0);
        var storedCurrent = null, currentGets = 0, currentSets = 0;
        Object.defineProperty(currentThrow.scheduler, 'currentTcb', {
          configurable: true,
          get: function() { currentGets++; return storedCurrent; },
          set: function(value) {
            currentSets++;
            if (value === currentThrow.target) throw 'current boom';
            storedCurrent = value;
          }
        });
        var currentError = '';
        try { currentThrow.scheduler.schedule(); } catch (e) { currentError = e; }
        check(currentError === 'current boom' && currentSets === 2 && currentGets > 0,
              'current setter source order');
        check(storedCurrent === currentThrow.worker &&
              currentThrow.scheduler.queueCount === 1,
              'current setter retains source');
        check(currentThrow.task.v1 === ID_HANDLER_B && currentThrow.task.v2 === 4 &&
              currentThrow.target.queue === currentThrow.packet &&
              currentThrow.target.state ===
                  (STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE),
              'current setter preserves prior effects');

        // An element setter is arbitrary user code. Mutating both loop and queue globals during
        // the first store must terminate the loop at one element and affect the later target mark.
        var liveSetter = oneWorker(null, 0);
        var oldDataSize = DATA_SIZE;
        var oldRunnable = STATE_RUNNABLE;
        var storedElement = -1, liveSets = 0;
        Object.defineProperty(liveSetter.packet.a2, '0', {
          configurable: true,
          get: function() { return storedElement; },
          set: function(value) {
            liveSets++;
            storedElement = value;
            DATA_SIZE = 1;
            STATE_RUNNABLE = 8;
          }
        });
        liveSetter.scheduler.schedule();
        DATA_SIZE = oldDataSize;
        STATE_RUNNABLE = oldRunnable;
        check(liveSets === 1 && storedElement === 1 && liveSetter.task.v2 === 1 &&
              !Object.hasOwn(liveSetter.packet.a2, 1),
              'live setter changes loop bound');
        check(liveSetter.scheduler.queueCount === 1 &&
              liveSetter.target.queue === liveSetter.packet &&
              liveSetter.target.state === (STATE_SUSPENDED | STATE_HELD | 8) &&
              liveSetter.scheduler.currentTcb === null,
              'live setter changes runnable bit');
        'ok'
        
});

;__ce.end(undefined);
