use anyhow::Result;
use clap::Parser;
use rusqlite::{params, Connection};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::path::PathBuf;
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Parser)]
#[command(name = "screenmind-daemon", version, about = "Fast capture daemon")]
struct Args {
    #[arg(long, default_value = ".")]
    db: PathBuf,
    #[arg(long)]
    emit: Option<String>,
}

#[derive(Serialize, Deserialize, Debug)]
struct Event {
    kind: String,
    app: String,
    title: String,
    text: String,
    ts: f64,
    fingerprint: String,
}

fn now() -> f64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs_f64())
        .unwrap_or(0.0)
}

fn init(conn: &Connection) -> Result<()> {
    conn.execute_batch(
        r#"
        CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ts REAL NOT NULL,
            kind TEXT NOT NULL,
            app TEXT,
            title TEXT,
            text TEXT,
            frame_path TEXT,
            a11y_json TEXT,
            metadata TEXT
        );
        CREATE INDEX IF NOT EXISTS idx_events_ts ON events(ts);
        CREATE INDEX IF NOT EXISTS idx_events_app ON events(app);
        "#,
    )?;
    Ok(())
}

fn fingerprint(text: &str) -> String {
    let mut h = Sha256::new();
    h.update(text.as_bytes());
    format!("{:x}", h.finalize())[..16].to_string()
}

fn insert_event(conn: &Connection, e: &Event) -> Result<i64> {
    conn.execute(
        "INSERT INTO events(ts, kind, app, title, text, frame_path, a11y_json, metadata) \
         VALUES (?,?,?,?,?,?,?,?)",
        params![
            e.ts,
            e.kind,
            e.app,
            e.title,
            e.text,
            "",
            "[]",
            serde_json::json!({"fingerprint": e.fingerprint}).to_string(),
        ],
    )?;
    Ok(conn.last_insert_rowid())
}

fn recent(conn: &Connection, limit: i64) -> Result<Vec<serde_json::Value>> {
    let mut stmt = conn.prepare(
        "SELECT id, ts, app, title, substr(text,1,200) FROM events ORDER BY ts DESC LIMIT ?",
    )?;
    let rows = stmt.query_map(params![limit], |r| {
        Ok(serde_json::json!({
            "id": r.get::<_, i64>(0)?,
            "ts": r.get::<_, f64>(1)?,
            "app": r.get::<_, Option<String>>(2)?,
            "title": r.get::<_, Option<String>>(3)?,
            "text": r.get::<_, Option<String>>(4)?,
        }))
    })?;
    let mut out = Vec::new();
    for r in rows {
        out.push(r?);
    }
    Ok(out)
}

fn main() -> Result<()> {
    let args = Args::parse();
    let conn = Connection::open(&args.db)?;
    init(&conn)?;

    match args.emit {
        Some(path) => {
            let data = std::fs::read_to_string(&path)?;
            let ev = Event {
                kind: "external".into(),
                app: "unknown".into(),
                title: "".into(),
                text: data.clone(),
                ts: now(),
                fingerprint: fingerprint(&data),
            };
            let id = insert_event(&conn, &ev)?;
            println!("{}", serde_json::json!({"id": id, "fingerprint": ev.fingerprint}));
        }
        None => {
            let recent_events = recent(&conn, 20)?;
            println!("{}", serde_json::to_string_pretty(&recent_events)?);
        }
    }
    Ok(())
}
