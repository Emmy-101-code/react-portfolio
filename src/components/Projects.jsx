import React from 'react'

const PROJECTS = [
  {id:1, title:'E-Commerce Website', desc:'A clean, interactive shopping platform built with React. It features pages like homepage, checkout, tracking, delivery, and orders , combining front-end and back-end functionality for a seamless user experience.', tech:['React','HTML','CSS','JAVASCRIPT','NODE JS','VERCEL'], link:'https://react-course-pro.vercel.app/'},
  {id:2, title:'Mapejoy Farm Website', desc:'A clean, modern site promoting farm sponsorship and sustainable milk production through a cost-efficient circular system.', tech:['HTML','CSS','JS','GITHUB'], link:'https://emmy-101-code.github.io/mapejoy-interaction/index.html'},
  {id:3, title:'Student Portal', desc:'A responsive student portal for accessing courses, grades, CGPA, announcements, and profiles with a clean, interactive interface. Student ID:student123 | Pass:1234', tech:['HTML','CSS','JS','GITHUB'], link:'https://emmy-101-code.github.io/student-portal-update-1/index.html'},
  {id:4, title:'Amazon Clone  ', desc:'A functional e-commerce clone with product listings, shopping cart, and checkout experience.', tech:['HTML','CSS','JS','GITHUB'], link:'https://emmy-101-code.github.io/amson-projeect/amazon.html'}
]

export default function Projects(){
  return (
    <section id="projects" className="projects container">
      <h2>Projects Completed</h2>
      <div className="project-grid">
        {PROJECTS.map(p => (
          <article className="project-card" key={p.id}>
            <div className="thumb">{p.title[0]}</div>
            <div className="project-body">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="meta">
                <div className="tech">{p.tech.join(' • ')}</div>
                <a className="link" href={p.link} target="_blank" rel="noreferrer">View</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
