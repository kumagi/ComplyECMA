/*---
description: lumen tests::jit_scheduler_graph_epoch_rebuilds_same_layout_blocks_identity_after_delayed_exit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'scheduler graph refill: ' + message;
        }

        // Keep all six entry records canonical. Handler A consumes one TCB queue node per
        // scheduler iteration, so the observable final packet cannot be reached until 1050
        // completely direct active iterations have crossed the 1024-transition refill boundary.
        var scheduler = new Scheduler();
        scheduler.addIdleTask(ID_IDLE, 0, null, 1);
        scheduler.addWorkerTask(ID_WORKER, 1000, null);

        var special = new Packet(null, ID_DEVICE_A, KIND_DEVICE);
        special.a1 = 131;
        var queue = special;
        for (var n = 0; n < 1050; n++) {
          var work = new Packet(queue, ID_WORKER, KIND_WORK);
          work.a1 = 0;
          work.a2[0] = 91;
          queue = work;
        }
        scheduler.addHandlerTask(ID_HANDLER_A, 2000, queue);
        scheduler.addHandlerTask(ID_HANDLER_B, 3000, null);
        scheduler.addDeviceTask(ID_DEVICE_A, 4000, null);
        scheduler.addDeviceTask(ID_DEVICE_B, 5000, null);

        var idle = scheduler.blocks[ID_IDLE];
        var handlerA = scheduler.blocks[ID_HANDLER_A];
        var handlerB = scheduler.blocks[ID_HANDLER_B];
        var original = scheduler.blocks[ID_DEVICE_A];
        var deviceB = scheduler.blocks[ID_DEVICE_B];
        var foreignTask = new DeviceTask(scheduler);
        var foreign = new TaskControlBlock(
            original.link, ID_DEVICE_A, original.priority, null, foreignTask);
        foreign.state = STATE_SUSPENDED | STATE_HELD;
        check(Object.keys(foreign).join('|') === Object.keys(original).join('|') &&
              Object.getPrototypeOf(foreign) === Object.getPrototypeOf(original) &&
              Object.keys(foreignTask).join('|') ===
                  Object.keys(original.task).join('|') &&
              Object.getPrototypeOf(foreignTask) ===
                  Object.getPrototypeOf(original.task),
              'same-layout replacement fixture');

        var kindGets = 0, getterState = -1, getterId = -1;
        var getterWasCurrent = false, getterSawOld = false;
        Object.defineProperty(special, 'kind', {
          configurable: true,
          get: function() {
            kindGets++;
            getterState = handlerA.state;
            getterId = scheduler.currentId;
            getterWasCurrent = scheduler.currentTcb === handlerA;
            getterSawOld = scheduler.blocks[ID_DEVICE_A] === original &&
                           deviceB.link === original;
            // Publish a complete, still-valid six-record graph. A stale epoch pointer would
            // enqueue `special` on the detached original Device A instead of this replacement.
            deviceB.link = foreign;
            scheduler.blocks[ID_DEVICE_A] = foreign;
            return KIND_DEVICE;
          }
        });

        scheduler.schedule();
        check(kindGets === 1 && getterState === STATE_RUNNING &&
              getterId === ID_HANDLER_A && getterWasCurrent && getterSawOld,
              'delayed getter ran once at source position');
        check(scheduler.queueCount === 1 && special.id === ID_HANDLER_A &&
              special.link === null && special.a1 === 91,
              'post-exit queue effects');
        check(foreign.queue === special &&
              foreign.state === (STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE) &&
              foreign.task === foreignTask && foreignTask.scheduler === scheduler,
              'replacement record received the packet');
        check(original.queue === null && original.state === STATE_SUSPENDED &&
              original.task.v1 === null,
              'detached record was never reached through a stale pointer');
        check(scheduler.blocks[ID_DEVICE_A] === foreign && deviceB.link === foreign &&
              foreign.link === handlerB && scheduler.list === deviceB,
              'rebuilt six-record owners');
        check(idle.task.scheduler === scheduler && handlerA.task.scheduler === scheduler &&
              scheduler.currentTcb === null && scheduler.currentId === ID_IDLE,
              'refilled session completed');
        'ok'
        
});

;__ce.end(undefined);
