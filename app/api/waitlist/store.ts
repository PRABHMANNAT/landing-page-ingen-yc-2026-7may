// Both stores assign the position and check uniqueness in one transaction.
export type Entry = { duplicate: boolean; position: number };
export async function reserve(email: string): Promise<Entry | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url || token) {
    if (!url || !token) throw new Error("Incomplete Redis configuration");
    const script = `local existing = redis.call('HGET', KEYS[1], ARGV[1])
 if existing then return {1, tonumber(existing)} end
 local position = redis.call('INCR', KEYS[2])
 redis.call('HSET', KEYS[1], ARGV[1], position)
 return {0,position}`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "EVAL",
        script,
        2,
        "{ingen}:emails",
        "{ingen}:sequence",
        email,
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const { result } = await response.json();
    if (
      !response.ok ||
      !Array.isArray(result) ||
      !Number.isSafeInteger(result[1]) ||
      result[1] < 1
    )
      throw new Error("Reservation unavailable");
    return { duplicate: result[0] === 1, position: result[1] };
  }
  const file =
    process.env.WAITLIST_DB_PATH ||
    (process.env.NODE_ENV === "development" && !process.env.RESEND_API_KEY
      ? "./.waitlist.sqlite"
      : null);
  if (!file) return null;
  const { DatabaseSync } = process.getBuiltinModule("node:sqlite");
  const db = new DatabaseSync(file);
  try {
    db.exec(
      "PRAGMA busy_timeout=3000;CREATE TABLE IF NOT EXISTS waitlist(position INTEGER PRIMARY KEY AUTOINCREMENT,email TEXT UNIQUE NOT NULL,created TEXT DEFAULT CURRENT_TIMESTAMP);BEGIN IMMEDIATE",
    );
    const entry = db
      .prepare("SELECT position FROM waitlist WHERE email=?")
      .get(email);
    const position = Number(
      entry?.position ??
        db.prepare("INSERT INTO waitlist(email) VALUES(?)").run(email)
          .lastInsertRowid,
    );
    db.exec("COMMIT");
    return { duplicate: !!entry, position };
  } finally {
    db.close();
  }
}
