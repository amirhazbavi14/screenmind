package main

import (
	"database/sql"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"time"

	_ "github.com/mattn/go-sqlite3"
)

type Event struct {
	ID    int64   `json:"id"`
	TS    float64 `json:"ts"`
	App   string  `json:"app"`
	Title string  `json:"title"`
	Text  string  `json:"text"`
}

func dataDir() string {
	h, err := os.UserHomeDir()
	if err != nil {
		return ".screenmind"
	}
	return filepath.Join(h, ".screenmind")
}

func open() (*sql.DB, error) {
	dir := dataDir()
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return nil, err
	}
	db, err := sql.Open("sqlite3", filepath.Join(dir, "events.db")+"?_busy_timeout=5000")
	if err != nil {
		return nil, err
	}
	_, err = db.Exec(`
		CREATE TABLE IF NOT EXISTS events (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			ts REAL NOT NULL,
			kind TEXT NOT NULL,
			app TEXT, title TEXT, text TEXT,
			frame_path TEXT, a11y_json TEXT, metadata TEXT
		);
	`)
	return db, err
}

func cmdInit() error {
	db, err := open()
	if err != nil {
		return err
	}
	defer db.Close()
	fmt.Printf("initialized at %s\n", dataDir())
	return nil
}

func cmdRecent(limit int) error {
	db, err := open()
	if err != nil {
		return err
	}
	defer db.Close()
	rows, err := db.Query(
		"SELECT id, ts, COALESCE(app,''), COALESCE(title,''), COALESCE(substr(text,1,200),'') "+
			"FROM events ORDER BY ts DESC LIMIT ?", limit,
	)
	if err != nil {
		return err
	}
	defer rows.Close()
	var out []Event
	for rows.Next() {
		var e Event
		if err := rows.Scan(&e.ID, &e.TS, &e.App, &e.Title, &e.Text); err != nil {
			return err
		}
		out = append(out, e)
	}
	enc := json.NewEncoder(os.Stdout)
	enc.SetIndent("", "  ")
	return enc.Encode(out)
}

func cmdInsert(text, app, title string) error {
	db, err := open()
	if err != nil {
		return err
	}
	defer db.Close()
	_, err = db.Exec(
		"INSERT INTO events(ts, kind, app, title, text) VALUES (?,?,?,?,?)",
		float64(time.Now().UnixNano())/1e9, "cli", app, title, text,
	)
	return err
}

func cmdStats() error {
	db, err := open()
	if err != nil {
		return err
	}
	defer db.Close()
	var n int
	if err := db.QueryRow("SELECT COUNT(*) FROM events").Scan(&n); err != nil {
		return err
	}
	fmt.Printf("{\"events\": %d}\n", n)
	return nil
}

func usage() {
	fmt.Println("screenmind-cli <command>")
	fmt.Println("  init                          initialize database")
	fmt.Println("  recent [limit]                list recent events")
	fmt.Println("  insert <app> <title> <text>   insert event")
	fmt.Println("  stats                         show stats")
}

func main() {
	if len(os.Args) < 2 {
		usage()
		os.Exit(1)
	}
	var err error
	switch os.Args[1] {
	case "init":
		err = cmdInit()
	case "recent":
		n := 20
		if len(os.Args) > 2 {
			fmt.Sscanf(os.Args[2], "%d", &n)
		}
		err = cmdRecent(n)
	case "insert":
		if len(os.Args) < 5 {
			usage()
			os.Exit(1)
		}
		err = cmdInsert(os.Args[4], os.Args[2], os.Args[3])
	case "stats":
		err = cmdStats()
	default:
		usage()
		os.Exit(1)
	}
	if err != nil {
		fmt.Fprintln(os.Stderr, "error:", err)
		os.Exit(1)
	}
}
