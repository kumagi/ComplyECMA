/*---
description: lumen tests::jit_scheduler_active_null_dispatches_all_richards_roles_and_owners
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        function check(value, message) {
          if (!value) throw 'active null roles: ' + message;
        }

        // Device's buffered packet moves to a lower-priority held target. Returning the current
        // TCB makes the following null iteration suspend it, while the target retains the owner.
        var deviceScheduler = new Scheduler();
        var deviceTask = new DeviceTask(deviceScheduler);
        var devicePacket = new Packet(null, ID_WORKER, KIND_DEVICE);
        devicePacket.a1 = 91;
        deviceTask.v1 = devicePacket;
        var deviceTarget = new TaskControlBlock(null, ID_WORKER, 1, null, {
          run: function() { throw 'device target ran'; }
        });
        deviceTarget.state = STATE_SUSPENDED | STATE_HELD;
        var device = new TaskControlBlock(
            null, ID_DEVICE_A, 2, null, deviceTask);
        device.state = STATE_RUNNING;
        deviceScheduler.blocks[ID_WORKER] = deviceTarget;
        deviceScheduler.list = device;
        deviceScheduler.schedule();
        check(deviceTask.v1 === null && deviceTarget.queue === devicePacket,
              'Device packet owner moved');
        check(devicePacket.link === null && devicePacket.id === ID_DEVICE_A &&
              devicePacket.a1 === 91 && deviceScheduler.queueCount === 1,
              'Device queue writes');
        check(device.state === STATE_SUSPENDED &&
              deviceTarget.state === (STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE) &&
              deviceScheduler.currentId === ID_DEVICE_A &&
              deviceScheduler.currentTcb === null,
              'Device completion');

        // HandlerTask and WorkerTask deliberately have the same three own fields in the same
        // order. A completed Handler work packet must take its queue arm, not Worker's null arm.
        var handlerScheduler = new Scheduler();
        var handlerTask = new HandlerTask(handlerScheduler);
        var handlerWork = new Packet(null, ID_WORKER, KIND_WORK);
        handlerWork.a1 = DATA_SIZE;
        handlerWork.a2[0] = 92;
        handlerTask.v1 = handlerWork;
        var handlerTarget = new TaskControlBlock(null, ID_WORKER, 1, null, {
          run: function() { throw 'handler target ran'; }
        });
        handlerTarget.state = STATE_SUSPENDED | STATE_HELD;
        var handler = new TaskControlBlock(
            null, ID_HANDLER_A, 2, null, handlerTask);
        handler.state = STATE_RUNNING;
        handlerScheduler.blocks[ID_WORKER] = handlerTarget;
        handlerScheduler.list = handler;
        handlerScheduler.schedule();
        check(handlerTask.v1 === null && handlerTarget.queue === handlerWork,
              'Handler work owner moved');
        check(handlerWork.link === null && handlerWork.id === ID_HANDLER_A &&
              handlerWork.a1 === DATA_SIZE && handlerScheduler.queueCount === 1,
              'Handler queue writes');
        check(handler.state === STATE_SUSPENDED &&
              handlerTarget.state === (STATE_SUSPENDED | STATE_HELD | STATE_RUNNABLE) &&
              handlerScheduler.currentId === ID_HANDLER_A &&
              handlerScheduler.currentTcb === null,
              'Handler completion');

        var workerScheduler = new Scheduler();
        var workerTask = new WorkerTask(workerScheduler, ID_HANDLER_A, 17);
        var worker = new TaskControlBlock(
            null, ID_WORKER, 2, null, workerTask);
        worker.state = STATE_RUNNING;
        workerScheduler.list = worker;
        workerScheduler.schedule();
        check(Object.keys(handlerTask).join('|') ===
              Object.keys(workerTask).join('|') &&
              Object.getPrototypeOf(handlerTask) !== Object.getPrototypeOf(workerTask),
              'Handler and Worker own layouts match');
        check(workerTask.v1 === ID_HANDLER_A && workerTask.v2 === 17,
              'Worker fields untouched');
        check(worker.state === STATE_SUSPENDED &&
              workerScheduler.currentId === ID_WORKER &&
              workerScheduler.currentTcb === null,
              'Worker completion');

        var idleScheduler = new Scheduler();
        var idleTask = new IdleTask(idleScheduler, 23, 1);
        var idle = new TaskControlBlock(null, ID_IDLE, 1, null, idleTask);
        idle.state = STATE_RUNNING;
        idleScheduler.list = idle;
        idleScheduler.schedule();
        check(idleTask.count === 0 && idleTask.v1 === 23,
              'Idle numeric writes');
        check(idle.state === STATE_HELD && idleScheduler.holdCount === 1 &&
              idleScheduler.currentId === ID_IDLE && idleScheduler.currentTcb === null,
              'Idle completion');

        check(device.task === deviceTask && handler.task === handlerTask &&
              worker.task === workerTask && idle.task === idleTask,
              'TCB task owners retained');
        check(deviceScheduler.list === device && handlerScheduler.list === handler &&
              workerScheduler.list === worker && idleScheduler.list === idle,
              'scheduler list owners retained');
        'ok'
        
});

;__ce.end(undefined);
