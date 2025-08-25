import * as admin from "firebase-admin";
import * as functions from "firebase-functions";

admin.initializeApp();
const db = admin.firestore();

export const onApproveSubmission = functions.firestore
  .document("submissions/{id}")
  .onUpdate(async (change) => {
    const before = change.before.data();
    const after = change.after.data();
    if (before.status !== "approved" && after.status === "approved") {
      // copy to posts
      await db.collection("posts").add({
        title: after.title,
        body: after.body,
        imageUrl: after.imageUrl || "",
        tags: after.tags || [],
        status: "approved",
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        authorId: after.authorId || null,
        authorName: after.authorName || "Student"
      });
      // (optional) delete original submission
      // await change.after.ref.delete();
      // (optional) send FCM notification here
    }
  });
