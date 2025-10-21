import React from 'react'
import profile from '../assets/profile.png'
import { SITE } from '../config'
export default function About(){
  return (
    <section id="about" className="about container">
      <h2>About Me</h2>
      <div className="about-grid">
        <div className="about-text">
          <p>I work with HTML, CSS, JavaScript, Layout, and Node.js. I love troubleshooting and solving problems, digging into research, and collaborating on meaningful tech projects.</p>
          <p>Focused on mastering full-stack development and creating impactful projects that showcase my growth.</p>
          <div className="skills">
            <span className="skill">React</span>
            <span className="skill">JavaScript</span>
            <span className="skill">HTML </span>
            <span className="skill"> CSS</span>
            <span className="skill"> Node.js</span>
          </div>
        </div>
        <div className="about-card">
          <div className="profile-wrap">
            <img src={profile} alt="profile" className="profile-img"/>
          </div>
          <h3>{SITE.owner}</h3>
          <p className="muted">{SITE.title}</p>
        </div>
      </div>
    </section>
  )
}
