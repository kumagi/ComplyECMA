
// ComplyECMA harvest hook, appended to lib.rs in a COPY of Lumen by
// harvest_embedded.sh: with CE_RECORD=<file>, every script that one of its
// #[test] functions evaluates is written down together with its result.
fn ce_record(engine: usize, src: &str, strict: bool, result: &Result<Completion, ParseError>) {
    use std::io::Write;
    static OUT: std::sync::Mutex<Option<std::fs::File>> = std::sync::Mutex::new(None);
    let Ok(path) = std::env::var("CE_RECORD") else { return };
    fn q(s: &str) -> String {
        let mut o = String::from("\"");
        for c in s.chars() {
            match c {
                '"' => o.push_str("\\\""),
                '\\' => o.push_str("\\\\"),
                c if (c as u32) < 32 || (c as u32) == 127 => o.push_str(&format!("\\u{:04x}", c as u32)),
                c => o.push(c),
            }
        }
        o.push('"');
        o
    }
    let thread = std::thread::current();
    let test = thread.name().unwrap_or("");
    let end = match result {
        Ok(Completion::Value(v)) => format!("\"out\":{}", q(v)),
        Ok(Completion::Throw { name, message }) => format!("\"err\":{}", q(&format!("{name}: {message}"))),
        Err(e) => format!("\"err\":{}", q(&format!("SyntaxError: {}", e.message))),
    };
    let line = format!("{{\"rt\":\"{engine:x}\",\"test\":{},\"file\":\"\",\"strict\":{strict},\"src\":{},{end}}}\n", q(test), q(src));
    let mut out = OUT.lock().unwrap_or_else(|e| e.into_inner());
    let file = out.get_or_insert_with(|| std::fs::OpenOptions::new().create(true).append(true).open(path).unwrap());
    let _ = file.write_all(line.as_bytes());
}
