import React from "react";
import { onApprovedPosts } from "../firebase";
import PostCard from "../components/PostCard";

export default function Feed(){
  const [posts,setPosts]=React.useState<any[]>([]);
  React.useEffect(()=>onApprovedPosts(setPosts),[]);
  return (
    <div>
      <h2 style={{margin:"0 0 .5rem"}}>News Feed</h2>
      <p className="card">School-wide announcements, achievements and reminders. Urgent alerts appear as push notifications.</p>
      {posts.map(p => <PostCard key={p.id} post={p}/>)}
      {!posts.length && <p>No posts yet.</p>}
    </div>
  );
}
