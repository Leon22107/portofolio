// DATA LAYER: membaca koleksi "projects" dari database artifact Claude (hanya ada di claude.ai).
async function getDb() {
  const claude = window.claude;
  if (!claude || !claude.use) return null;
  try { return await claude.use('db'); } catch { return null; }
}

export class ClaudeDbProjectRepository {
  subscribe(onChange) {
    let stop = () => {};
    let closed = false;
    getDb().then((db) => {
      if (!db || closed) return;
      stop = db.collection('projects').onSnapshot(
        (snap) => onChange(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
        () => {},
      );
    });
    return () => { closed = true; stop(); };
  }
}
