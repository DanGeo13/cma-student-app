import React from "react";
import { onEvents } from "../firebase";

export default function Events(){
  const [events,setEvents]=React.useState<any[]>([]);
  React.useEffect(()=>onEvents(setEvents),[]);
  return (
    <div>
      <h2>Events & Key Dates</h2>
      <div className="card">
        {events.map(ev =>
          <div key={ev.id} style={{padding:".5rem 0",borderBottom:"1px solid #eef3f5"}}>
            <strong>{ev.title}</strong><br/>
            <small>{new Date(ev.start).toLocaleString()} — {new Date(ev.end).toLocaleString()}</small><br/>
            {ev.location && <small>{ev.location}</small>}
          </div>
        )}
        {!events.length && <p>No events yet.</p>}
      </div>
    </div>
  );
}
