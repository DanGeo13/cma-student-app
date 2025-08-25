import React from "react";
export default function PostCard({post}:{post:any}){
  return (
    <article className="card" style={{marginBottom:"1rem"}}>
      <div className="kicker">{new Date(post.createdAt?.toMillis?.() ?? Date.now()).toLocaleString()}</div>
      <h3 style={{margin:"0.3rem 0 0.5rem"}}>{post.title}</h3>
      {post.imageUrl && <img src={post.imageUrl} alt="" style={{width:"100%",borderRadius:"10px"}}/>}
      <p>{post.body}</p>
      {post.tags?.length ? <div style={{display:"flex",gap:6,marginTop:8}}>
        {post.tags.map((t:string)=><span className="badge" key={t}>{t}</span>)}
      </div> : null}
    </article>
  );
}
