/*---
description: lumen tests::jit_scheduler_active_handler_incoming_suspend_parity_case
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {



        for (var i = 0; i < 110; i++) runRichards();
        var scheduler = new Scheduler();
        var handler = new HandlerTask(scheduler);
        var p3 = new Packet(null, ID_WORKER, KIND_DEVICE);
        var p2 = new Packet(p3, ID_WORKER, KIND_DEVICE);
        var p1 = new Packet(p2, ID_WORKER, KIND_DEVICE);
        var current = new TaskControlBlock(null, ID_HANDLER_A, 2, p1, handler);
        scheduler.blocks[ID_HANDLER_A] = current;
        scheduler.list = current;
        scheduler.schedule();
        var deviceState = current.state;
        var deviceQueueNull = current.queue === null;
        var deviceChainComplete = handler.v2.link.link.link === null;
        var deviceCurrentNull = scheduler.currentTcb === null;
        var wScheduler = new Scheduler();
        var wHandler = new HandlerTask(wScheduler);
        var oldWork = new Packet(null, ID_HANDLER_A, KIND_WORK);
        var newWork = new Packet(null, ID_HANDLER_A, KIND_WORK);
        var wCurrent = new TaskControlBlock(null, ID_HANDLER_A, 2, newWork, wHandler);
        wHandler.v1 = oldWork;
        wScheduler.blocks[ID_HANDLER_A] = wCurrent;
        wScheduler.list = wCurrent;
        wScheduler.schedule();
        var workState = wCurrent.state;
        [deviceState, deviceQueueNull, deviceChainComplete, deviceCurrentNull,
         workState, wHandler.v1 === oldWork,
         oldWork.link === newWork, newWork.link === null].join('|')
        
});

;__ce.end(undefined);
