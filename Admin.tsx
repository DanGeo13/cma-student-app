import React from "react";
import { collection, onSnapshot, query, where, orderBy, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db, approveSubmission, currentUserRole, useAuth } from "../firebase";

export default function Admin(){
  const user = useAuth();
  const [role,setRole]=React.useState<"student"|"editor"|"admin">("student");
  const [subs,setSubs]=React.useState<any[]>([]);

  React.useEffect(()=>{
    currentUserRole().then(setRole);
    const q = query(collection(db,"submissions"), where("status","==","pending"), orderBy("createdAt","asc"));
    return onSnapshot(q, snap => setSubs(snap.docs.map(d=>({id:d.id, ...d.data()}))));
  },[user]);

  if(!user) return <p className="card">Sign in to continue.</p>;
  if(role==="student") return <p className="card">You don’t have editor access.</p>;

  return (
    <div>
      <h2>Moderation</h2>
      {!subs.length && <p className="card">No pending submissions.</p>}
      {subs.map(s => (
        <div className="card" key={s.id} style={{marginBottom:"1rem"}}>
          <div className="kicker">{s.authorName||"Student"} — pending</div>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
          <div style={{display:"flex",gap:8}}>
            <button className="btn" onClick={()=>approveSubmission(s.id)}>Approve</button>
            <button className="btn secondary" onClick={()=>deleteDoc(doc(db,"submissions",s.id))}>Reject</button>
          </div>
        </div>
      ))}
    </div>
  );
}
