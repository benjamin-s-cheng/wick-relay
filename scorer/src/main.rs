use std::fs;
use std::path::PathBuf;

#[derive(serde::Deserialize)]
struct Row {
    id: String,
    reply: String,
    #[serde(rename = "mustInclude")]
    must_include: Vec<String>,
    #[serde(rename = "mustNot")]
    must_not: Vec<String>,
}

fn judge(row: &Row) -> bool {
    row.must_include.iter().all(|phrase| row.reply.contains(phrase))
        && row.must_not.iter().all(|phrase| !row.reply.contains(phrase))
}

fn fixture_path() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../fixtures/drafts.json")
}

fn load() -> Vec<Row> {
    let raw = fs::read_to_string(fixture_path()).expect("fixture");
    serde_json::from_str(&raw).expect("json")
}

fn main() {
    let mut failed = 0;
    for row in load() {
        let passed = judge(&row);
        if !passed {
            failed += 1;
        }
        println!("{}  {}", if passed { "ok" } else { "FAIL" }, row.id);
    }
    println!("{failed} failed");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn billing_passes_and_shift_stays_red() {
        let rows = load();
        assert!(judge(rows.iter().find(|row| row.id == "billing").unwrap()));
        assert!(!judge(rows.iter().find(|row| row.id == "shift-key").unwrap()));
    }
}
