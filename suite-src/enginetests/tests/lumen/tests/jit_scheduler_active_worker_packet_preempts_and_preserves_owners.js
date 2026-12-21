/*---
description: lumen tests::jit_scheduler_active_worker_packet_preempts_and_preserves_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active worker packet owners: ' + message;
        }
        function oneWorker(link, v1, v2) {
          var scheduler = new Scheduler();
          var task = new WorkerTask(scheduler, v1, v2);
          var packet = new Packet(link, ID_WORKER, KIND_WORK);
          var worker = new TaskControlBlock(
              null, ID_WORKER, 1000, packet, task);
          var target = new TaskControlBlock(
              null, ID_HANDLER_B, 2000, null, new HandlerTask(scheduler));
          // queue() still publishes and preempts to this TCB, but the held bit keeps the
          // following scheduler iteration finite and leaves the packet available to inspect.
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
        function checkQueued(one, sourceQueue, sourceState, targetState, label) {
          check(one.scheduler.queueCount === 1, label + ' queue count');
          check(one.worker.queue === sourceQueue && one.worker.state === sourceState,
                label + ' source dequeue');
          check(one.target.queue === one.packet && one.target.state === targetState,
                label + ' target publication');
          check(one.packet.link === null && one.packet.id === ID_WORKER &&
                one.packet.a1 === 0, label + ' queue prefix');
          check(one.scheduler.currentId === ID_WORKER &&
                one.scheduler.currentTcb === null, label + ' scheduler completion');
        }

        // Exercise the canonical toggle and the v2 wrap while retaining the packet payload and
        // the source successor through independent owners.
        var successor = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        successor.a1 = 77;
        var direct = oneWorker(successor, ID_HANDLER_A, 24);
        var payload = direct.packet.a2;
        direct.scheduler.schedule();
        check(direct.task.v1 === ID_HANDLER_B && direct.task.v2 === 2,
              'direct Worker numerics');
        check(payload === direct.packet.a2 && payload.join(',') === '25,26,1,2',
              'direct payload identity');
        check(successor.a1 === 77, 'direct successor remains live');
        checkQueued(direct, successor, STATE_RUNNABLE,
                    STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE, 'direct');

        var reverse = oneWorker(null, ID_HANDLER_B, 26);
        reverse.scheduler.schedule();
        check(reverse.task.v1 === ID_HANDLER_A && reverse.task.v2 === 4,
              'reverse Worker numerics');
        check(reverse.packet.a2.join(',') === '1,2,3,4', 'reverse payload');
        checkQueued(reverse, null, STATE_RUNNING,
                    STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE, 'reverse');

        // The source successor can be the packet itself. queue() later clears packet.link, but
        // both TCB queues must retain their separate owners of the packet.
        var selfLink = oneWorker(null, ID_HANDLER_A, 0);
        selfLink.packet.link = selfLink.packet;
        selfLink.scheduler.schedule();
        check(selfLink.worker.queue === selfLink.packet &&
              selfLink.target.queue === selfLink.packet,
              'self link aliases both queues');
        check(selfLink.packet.link === null && selfLink.task.v2 === 4,
              'self link queue rewrite');
        checkQueued(selfLink, selfLink.packet, STATE_RUNNABLE,
                    STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE, 'self link');

        // Likewise, moving the current TCB itself out of packet.link must not release it before
        // the source queue takes ownership. Break the intentional cycle after observing it.
        var currentLink = oneWorker(null, ID_HANDLER_A, 0);
        currentLink.packet.link = currentLink.worker;
        currentLink.scheduler.schedule();
        check(currentLink.worker.queue === currentLink.worker &&
              currentLink.worker.priority === 1000, 'current link survives transfer');
        checkQueued(currentLink, currentLink.worker, STATE_RUNNABLE,
                    STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE, 'current link');
        currentLink.worker.queue = null;

        // Worker names are live values. These cases must replay when they no longer match the
        // profiled Richards constants rather than baking old loop bounds, ids, or state bits.
        var oldDataSize = DATA_SIZE;
        var shortLoop = oneWorker(null, ID_HANDLER_A, 0);
        DATA_SIZE = 2;
        shortLoop.scheduler.schedule();
        DATA_SIZE = oldDataSize;
        check(shortLoop.task.v2 === 2 && shortLoop.packet.a2[0] === 1 &&
              shortLoop.packet.a2[1] === 2 && !Object.hasOwn(shortLoop.packet.a2, 2) &&
              !Object.hasOwn(shortLoop.packet.a2, 3), 'live DATA_SIZE');
        checkQueued(shortLoop, null, STATE_RUNNING,
                    STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE, 'short loop');

        var oldSuspendedRunnable = STATE_SUSPENDED_RUNNABLE;
        var oldRunning = STATE_RUNNING;
        var oldRunnable = STATE_RUNNABLE;
        var liveState = oneWorker(null, ID_HANDLER_A, 0);
        STATE_SUSPENDED_RUNNABLE = 8;
        STATE_RUNNING = 16;
        STATE_RUNNABLE = 17;
        liveState.worker.state = STATE_SUSPENDED_RUNNABLE;
        liveState.scheduler.schedule();
        STATE_SUSPENDED_RUNNABLE = oldSuspendedRunnable;
        STATE_RUNNING = oldRunning;
        STATE_RUNNABLE = oldRunnable;
        check(liveState.worker.state === 16 && liveState.target.state === 23,
              'live active state names');
        check(liveState.scheduler.queueCount === 1 &&
              liveState.scheduler.currentTcb === null, 'live state completion');

        var oldHandlerA = ID_HANDLER_A;
        var oldHandlerB = ID_HANDLER_B;
        var liveIds = oneWorker(null, ID_HANDLER_A, 0);
        ID_HANDLER_A = 7;
        ID_HANDLER_B = 8;
        liveIds.task.v1 = ID_HANDLER_A;
        liveIds.scheduler.blocks[ID_HANDLER_B] = liveIds.target;
        liveIds.scheduler.schedule();
        ID_HANDLER_A = oldHandlerA;
        ID_HANDLER_B = oldHandlerB;
        check(liveIds.task.v1 === 8 && liveIds.packet.id === ID_WORKER,
              'live handler ids');
        check(liveIds.target.queue === liveIds.packet &&
              liveIds.scheduler.currentTcb === null, 'live id target');
        'ok'
        
});

;__ce.end(undefined);
