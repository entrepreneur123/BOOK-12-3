CREATE TABLE IF NOT EXISTS reviews(id INTEGER PRIMARY KEY, book TEXT NOT NULL, nick TEXT NOT NULL, body TEXT NOT NULL, stars INTEGER NOT NULL DEFAULT 0, dev TEXT NOT NULL, ip TEXT NOT NULL, created INTEGER NOT NULL, likes INTEGER NOT NULL DEFAULT 0, replies INTEGER NOT NULL DEFAULT 0, reports INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS reviews_book ON reviews(book, hidden, created);
CREATE INDEX IF NOT EXISTS reviews_ip ON reviews(ip, created);
CREATE TABLE IF NOT EXISTS replies(id INTEGER PRIMARY KEY, rid INTEGER NOT NULL, nick TEXT NOT NULL, body TEXT NOT NULL, dev TEXT NOT NULL, ip TEXT NOT NULL, created INTEGER NOT NULL, reports INTEGER NOT NULL DEFAULT 0, hidden INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS replies_rid ON replies(rid, created);
CREATE INDEX IF NOT EXISTS replies_ip ON replies(ip, created);
CREATE INDEX IF NOT EXISTS reviews_dev ON reviews(dev, created);
CREATE INDEX IF NOT EXISTS replies_dev ON replies(dev, created);
CREATE TABLE IF NOT EXISTS likes(rid INTEGER NOT NULL, dev TEXT NOT NULL, ip TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(rid, dev));
CREATE INDEX IF NOT EXISTS likes_ip ON likes(ip, created);
CREATE TABLE IF NOT EXISTS reports(kind TEXT NOT NULL, tid INTEGER NOT NULL, ip TEXT NOT NULL, dev TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(kind, tid, ip));
-- 고전 랭킹(12-14): 기기마다 하루(한국 날짜)에 책 한 권 한 번. dev·ip는 소금 해시. 35일 지난 줄은 서버가 가끔 지운다
CREATE TABLE IF NOT EXISTS reads(day INTEGER NOT NULL, book TEXT NOT NULL, dev TEXT NOT NULL, ip TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(day, book, dev)) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS reads_created ON reads(created, book);
CREATE INDEX IF NOT EXISTS reads_ip ON reads(ip, created);
