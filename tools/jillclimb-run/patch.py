"""Add ComplyECMA's runner to a jillclimb checkout (argument: its directory).

The conformance embedder's services keep what a test prints to themselves and
count time in virtual milliseconds from 1970; a shell prints and knows the time.
A module that does not exist stops their realm for good; a shell rejects the import.
"""
import shutil
import sys
from pathlib import Path

root = Path(sys.argv[1])
here = Path(__file__).resolve().parent
embedder = root / "tests/conformance/embedder"
shutil.copyfile(here / "main.rs", embedder / "complyecma_run.rs")


def patch(path, old, new):
    text = path.read_text()
    if new in text:
        return
    if text.count(old) != 1:
        sys.exit(f"{path}: patch point not found")
    path.write_text(text.replace(old, new))


patch(embedder / "BUILD.bazel", 'host_test(\n    name = "embedder_test",', '''host_binary(
    name = "complyecma_run",
    testonly = True,
    src = "complyecma_run.rs",
    deps = [
        "//jillclimb",
        "//tests/conformance/embedder/fixtures",
        "//tests/conformance/embedder/services",
        "//tests/conformance/host",
    ],
)

host_test(
    name = "embedder_test",''')
services = embedder / "services/lib.rs"
patch(services, "Ok(units) => host.observe(units),",
      'Ok(units) => {\n                        println!("{}", String::from_utf16_lossy(units));\n'
      "                        host.observe(units)\n                    }")
patch(services, "        self.counter.utc_millis().await\n",
      "        let _ = &self.counter;\n"
      "        let now = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH);\n"
      "        Ok(now.ok().and_then(|time| i64::try_from(time.as_millis()).ok()))\n")
patch(embedder / "fixtures/lib.rs",
      "            Self::File(_) | Self::Text(_) | Self::Json(_) | Self::Unlisted => {",
      "            Self::Unlisted => ModuleResolution::Rejected(ErrorKind::Type),\n"
      "            Self::File(_) | Self::Text(_) | Self::Json(_) => {")
