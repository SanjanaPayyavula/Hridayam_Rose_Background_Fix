import React, { useState } from 'react';
import { TEAM_MEMBERS } from '../data/teamData';
import './lms.css';

const DEPARTMENTS = [...new Set(TEAM_MEMBERS.map((m) => m.department))];

export function TeamPages() {
  const [dept, setDept] = useState<(typeof DEPARTMENTS)[number]>('Product & Engineering');
  const [memberId, setMemberId] = useState<string | null>(null);
  const member = TEAM_MEMBERS.find((m) => m.id === memberId);
  if (member) return (
    <div className="lms team"><article className="panel">
      <button onClick={() => setMemberId(null)}>Back to team</button>
      <h1 style={{ marginTop: 16 }}>{member.name.replace(' [Last Name Pending]', '')}</h1>
      <p><strong>{member.designation}</strong></p>
      <p>{member.bio}</p>
      <ul>{member.highlights?.map((h) => <li key={h}>{h}</li>)}</ul>
    </article></div>
  );
  const people = TEAM_MEMBERS.filter((m) => m.department === dept);
  const named = people.filter((m) => m.verificationStatus !== 'placeholder');
  const open = people.filter((m) => m.verificationStatus === 'placeholder');
  return (
    <div className="lms team"><div >
      <h1>The people behind Hridayam</h1>
      <p>Hridayam is owned by Belvo Ventures Group (BVG).</p>
      <div className="tabs">
        {DEPARTMENTS.map((d) => <button key={d} aria-pressed={d === dept} onClick={() => setDept(d)}>{d}</button>)}
      </div>
      <ul className="cards">
        {named.map((m) => (
          <li key={m.id}>
            <span className="avatar" aria-hidden="true">{m.name.replace(' [Last Name Pending]', '').split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
            <span className="role">{m.designation}</span>
            <h3>{m.name.replace(' [Last Name Pending]', '')}</h3>
            <p>{m.bio}</p>
            <button className="link" onClick={() => setMemberId(m.id)}>View profile</button>
          </li>
        ))}
        {open.map((m) => <li key={m.id}><span className="role">{m.designation}</span><h3>To be announced</h3></li>)}
      </ul>
    </div></div>
  );
}
