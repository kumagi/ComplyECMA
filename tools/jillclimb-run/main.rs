//! Run one JavaScript file in jillclimb with the host of its own conformance
//! embedder ($262, agents, module loader). ComplyECMA's counterpart of a shell:
//! print writes to stdout, an uncaught error goes to stderr as `Uncaught Name:
//! message` with exit status 1.
//!
//! install_engine.sh builds it next to that embedder (tests/conformance/embedder),
//! whose evaluation order it follows (Apache-2.0, Copyright 2026 OpenAI).
#![forbid(unsafe_code)]

use std::collections::TryReserveError;
use std::process::ExitCode;

use jillclimb::{
    CompileError, CompileOptions, ExecutionError, Fault, Goal, ModuleError, ObjectHandle, OwnValue,
    Policy, Realm, ValueHandle, compile,
};
use jillclimb_fixtures::Fixtures;
use jillclimb_host::{Deadline, conformance_policy, run};
use jillclimb_services::{AgentGrant, Services, with_agents};

type Thrown = ExecutionError<TryReserveError>;

fn main() -> ExitCode {
    let (mut module, mut agents, mut can_block, mut path) = (false, false, true, None);
    for arg in std::env::args().skip(1) {
        match arg.as_str() {
            "--module" => module = true,
            "--agents" => agents = true,
            "--cannot-block" => can_block = false,
            _ => path = Some(arg),
        }
    }
    let Some(path) = path else {
        eprintln!("usage: jillclimb-run [--module] [--agents] [--cannot-block] file.js");
        return ExitCode::from(2);
    };
    let source = match std::fs::read(&path) {
        Ok(bytes) => String::from_utf8_lossy(&bytes).into_owned(),
        Err(error) => {
            eprintln!("{path}: {error}");
            return ExitCode::from(2);
        }
    };
    let policy = conformance_policy();
    let outcome = if agents && !module {
        // Agents and the module loader exclude each other in this host.
        let grant = AgentGrant::Concurrent { can_block };
        match with_agents(&policy, grant, Deadline::default(), |services, realm, _| {
            script(services, realm, &source, &policy)
        }) {
            Ok(result) => result,
            Err(error) => Err(format!("Uncaught InternalError: {error}")),
        }
    } else {
        single(&path, &source, module, &policy)
    };
    match outcome {
        Ok(()) => ExitCode::SUCCESS,
        Err(text) => {
            eprintln!("{text}");
            ExitCode::FAILURE
        }
    }
}

/// One realm with a loader for the files beside the test.
fn single(path: &str, source: &str, module: bool, policy: &Policy) -> Result<(), String> {
    let host = |error: std::io::Error| format!("Uncaught InternalError: {error}");
    let path = std::path::Path::new(path);
    let root = path.file_name().and_then(|n| n.to_str()).unwrap_or("main.js");
    let directory = match path.parent() {
        Some(p) if !p.as_os_str().is_empty() => p,
        _ => std::path::Path::new("."),
    };
    let mut files = Vec::new();
    for entry in std::fs::read_dir(directory).map_err(host)?.flatten() {
        let Ok(name) = entry.file_name().into_string() else { continue };
        if name != root && entry.path().is_file() {
            // A file of a neighbouring test may vanish while we look.
            if let Ok(bytes) = std::fs::read(entry.path()) {
                files.push((name, bytes));
            }
        }
    }
    let mut names: Vec<&str> = files.iter().map(|(name, _)| name.as_str()).collect();
    names.push(root);
    names.sort_unstable();
    let listing = names.join("\0");
    let mut fixtures = Fixtures::new(root).map_err(host)?;
    for (name, bytes) in &files {
        fixtures.add(name, bytes).map_err(host)?;
    }
    if !module {
        fixtures.script_source(source).map_err(host)?;
    }
    if fixtures.has_files() {
        fixtures.close_directory(listing.as_bytes()).map_err(host)?;
    }
    let services = Services::default();
    services.enable_module_requests();
    let realm = Realm::new(&services, policy);
    run(services.install(&realm)).map_err(|error| uncaught(&realm, error))?;
    let options = CompileOptions {
        goal: if module { Goal::Module } else { Goal::Script },
        ..CompileOptions::default()
    };
    let program = run(compile(&services, source, options, policy)).map_err(rejected)?;
    let mut requests = fixtures.requests(&realm, policy);
    let result = if module {
        match requests.execute(program) {
            Ok(value) => Ok(value),
            Err(ModuleError::Link(failure)) => {
                return Err(format!("Uncaught {}: {failure}", failure.kind()));
            }
            Err(ModuleError::Execution(error)) => Err(error),
        }
    } else {
        services.execute(&realm, &program)
    };
    let evaluation = match result {
        Ok(ValueHandle::Object(id)) if module => {
            Some(realm.retain_object(id).map_err(|error| uncaught(&realm, error))?)
        }
        Ok(_) => None,
        Err(error) => return Err(fault(&services).unwrap_or_else(|| uncaught(&realm, error))),
    };
    requests
        .drain()
        .map_err(|error| fault(&services).unwrap_or_else(|| uncaught(&realm, error)))?;
    if let Some(saved) = evaluation {
        let id = realm.object_handle(&saved).map_err(|error| uncaught(&realm, error))?;
        match realm.promise_result(id) {
            Ok(Some(_)) => {}
            Ok(None) => return Err("Uncaught InternalError: module evaluation never finished".into()),
            Err(error) => return Err(uncaught(&realm, error)),
        }
    }
    finish(&services, &realm)
}

fn script<'a, 'b>(
    services: &Services<'a, 'b>,
    realm: &Realm<'_, Services<'a, 'b>>,
    source: &str,
    policy: &Policy,
) -> Result<(), String> {
    let program =
        run(compile(services, source, CompileOptions::default(), policy)).map_err(rejected)?;
    services
        .execute(realm, &program)
        .and_then(|_| services.drain(realm))
        .map_err(|error| fault(services).unwrap_or_else(|| uncaught(realm, error)))?;
    finish(services, realm)
}

fn finish(services: &Services, realm: &Realm<'_, Services>) -> Result<(), String> {
    if let Some(text) = fault(services) {
        return Err(text);
    }
    match realm.has_unhandled_rejection() {
        Ok(false) => Ok(()),
        Ok(true) => Err("Possibly unhandled promise rejection".into()),
        Err(error) => Err(uncaught(realm, error)),
    }
}

/// The reason why the host stopped the realm, such as an exhausted quota.
fn fault(services: &Services) -> Option<String> {
    services
        .take_fault()
        .map(|error| format!("Uncaught InternalError: {error}"))
}

fn rejected(error: CompileError<TryReserveError>) -> String {
    match error {
        CompileError::Syntax { .. } => format!("Uncaught SyntaxError: {error}"),
        CompileError::Fault(error) => format!("Uncaught InternalError: {error}"),
    }
}

fn uncaught(realm: &Realm<'_, Services>, error: Thrown) -> String {
    match error {
        ExecutionError::Exception(value) => {
            format!("Uncaught {}", describe(realm, value).unwrap_or_else(|_| "exception".into()))
        }
        ExecutionError::Fault(Fault::Unsupported) => {
            "Uncaught InternalError: the engine reports this as unsupported".into()
        }
        other => format!("Uncaught InternalError: {other}"),
    }
}

fn describe(realm: &Realm<'_, Services>, value: ValueHandle) -> Result<String, Thrown> {
    let id = match value {
        ValueHandle::Object(id) => id,
        ValueHandle::String(id) => return realm.with_string(id, String::from_utf16_lossy),
        ValueHandle::Number(n) => return Ok(n.to_string()),
        ValueHandle::Boolean(b) => return Ok(b.to_string()),
        ValueHandle::Undefined => return Ok("undefined".into()),
        ValueHandle::Null => return Ok("null".into()),
        _ => return Ok("exception".into()),
    };
    // Data properties only: no guest code runs while an error is reported.
    let label = realm.error_label(value)?.map(|label| label.to_string());
    let name = match label {
        Some(label) if label != "Error" => label,
        label => {
            let constructor = match property(realm, id, "constructor")? {
                Some(ValueHandle::Object(id)) => property(realm, id, "name")?,
                _ => None,
            };
            match constructor {
                Some(ValueHandle::String(id)) => realm.with_string(id, String::from_utf16_lossy)?,
                _ => label.unwrap_or_else(|| "object".into()),
            }
        }
    };
    Ok(match property(realm, id, "message")? {
        Some(ValueHandle::String(id)) => {
            format!("{name}: {}", realm.with_string(id, String::from_utf16_lossy)?)
        }
        _ => name,
    })
}

/// Read a data property of an object or of what it inherits from.
fn property(
    realm: &Realm<'_, Services>,
    mut object: ObjectHandle,
    key: &str,
) -> Result<Option<ValueHandle>, Thrown> {
    let key: Vec<u16> = key.encode_utf16().collect();
    for _ in 0..16 {
        let Some(found) = realm.inspect_object(object, &key)? else { return Ok(None) };
        match (found.value(), found.prototype()) {
            (OwnValue::Data(value), _) => return Ok(Some(value)),
            (OwnValue::Absent, Some(next)) => object = next,
            _ => return Ok(None),
        }
    }
    Ok(None)
}
