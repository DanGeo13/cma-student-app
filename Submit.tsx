import React from "react";
import { submitDraft, useAuth } from "../firebase";

export default function Submit(){
  const user = useAuth();
  const [title,setTitle]=React.useState("");
  const [body,setBody]=React.useState("");
  const [imageUrl,setImageUrl]=React.useState("");
  const [busy,setBusy]=React.useState(false);
  if(!user) return <p className="card">Please sign in with your school account to submit a draft for approval.</p>;

  async function handleSubmit(e:React.FormEvent){
    e.preventDefault(); setBusy(true);
    await submitDraft({title, body, imageUrl});
    setTitle(""); setBody(""); setImageUrl(""); setBusy(false);
    alert("Thanks! Your post was submitted for approval.");
  }

  return (
    <div>
      <h2>Submit a Post</h2>
      <form className="card" onSubmit={handleSubmit}>
        <label>Title<br/><input className="input" value={title} onChange={e=>setTitle(e.target.value)} required/></label><br/>
        <label>Body<br/><textarea className="input" rows={6} value={body} onChange={e=>setBody(e.target.value)} required/></label><br/>
        <label>Image URL (optional)<br/><input className="input" value={imageUrl} onChange={e=>setImageUrl(e.target.value)} /></label><br/>
        <button className="btn" disabled={busy}>{busy ? "Submitting…" : "Submit for approval"}</button>
      </form>
    </div>
  );
}
