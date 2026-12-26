(function() {
    var type_impls = Object.fromEntries([["cranelift",[]],["cranelift_codegen",[]],["cranelift_interpreter",[]],["file_per_thread_logger",[]]]);
    if (window.register_type_impls) {
        window.register_type_impls(type_impls);
    } else {
        window.pending_type_impls = type_impls;
    }
})()
//{"start":55,"fragment_lengths":[16,25,29,30]}