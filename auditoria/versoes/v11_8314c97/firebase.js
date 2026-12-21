// Conexão com o Firebase (Firestore). Preencha firebase-config.js com os dados do seu projeto.
import { firebaseConfig } from "./firebase-config.js";

const ok = firebaseConfig && firebaseConfig.projectId && !String(firebaseConfig.apiKey || "").startsWith("COLE_");
if (!ok) {
  window.fbResolve(null);
} else {
  try {
    const V = "13.5.0";
    const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
    const app = initializeApp(firebaseConfig);
    const db = fs.getFirestore(app);
    const adapt = (snap) => ({
      docs: snap.docs.map((d) => ({ id: d.id, exists: true, data: () => d.data() })),
      metadata: snap.metadata,
    });
    const collection = (name) => ({
      doc: (id) => ({
        set: (data) => fs.setDoc(fs.doc(db, name, id), data),
        delete: () => fs.deleteDoc(fs.doc(db, name, id)),
      }),
      onSnapshot: (next, err) => fs.onSnapshot(fs.collection(db, name), (s) => next(adapt(s)), err),
    });
    window.fbResolve({ collection });
  } catch (e) {
    console.error(e);
    window.fbResolve(null);
  }
}
