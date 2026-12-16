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
-- 이용권(12-16, 월정액 대비: site/api.js의 /api/pass…). 코드 하나 = days일. dev = 지금 이 코드를 쥔 기기(X-Dev 소금 해시, 아직 안 썼으면 NULL),
-- start~until = 이 코드가 맡은 구간(ms. 이용권이 남은 기기에 넣으면 그 끝에 잇는다), moves = 다른 기기로 옮긴 횟수(3번까지), used = 처음 쓴 때
-- 기기의 이용권 끝 = SELECT MAX(until) FROM pass_codes WHERE dev=? (색인 pass_codes_dev 하나로 답한다)
CREATE TABLE IF NOT EXISTS pass_codes(code TEXT PRIMARY KEY, days INTEGER NOT NULL, note TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL, dev TEXT, start INTEGER NOT NULL DEFAULT 0, until INTEGER NOT NULL DEFAULT 0, moves INTEGER NOT NULL DEFAULT 0, used INTEGER NOT NULL DEFAULT 0) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS pass_codes_dev ON pass_codes(dev, until);
-- 코드 넣기에 실패한 시도(없는 코드·너무 자주 옮김): 기기·주소마다 10분에 몇 번까지만(코드 맞히기 막기). 하루 지난 줄은 서버가 가끔 지운다
CREATE TABLE IF NOT EXISTS pass_tries(dev TEXT NOT NULL, ip TEXT NOT NULL, created INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS pass_tries_dev ON pass_tries(dev, created);
CREATE INDEX IF NOT EXISTS pass_tries_ip ON pass_tries(ip, created);
