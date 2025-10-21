import React, {useState} from 'react'
import { SITE } from '../config'
export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [status, setStatus] = useState(null)
  const onChange = e => setForm({...form, [e.target.name]: e.target.value})
  const onSubmit = e => {
    e.preventDefault()
    setStatus('Sending...')
    setTimeout(()=> {
      setStatus('Message sent — thank you!')
      setForm({name:'', email:'', message:''})
    }, 900)
  }
  return (
    <section id="contact" className="contact container">
      <h2>Contact</h2>
      <div className="contact-grid">
        <form className="contact-form" onSubmit={onSubmit}>
          <input name="name" value={form.name} onChange={onChange} placeholder="Your name" required/>
          <input name="email" value={form.email} onChange={onChange} placeholder="Your email" required/>
          <textarea name="message" value={form.message} onChange={onChange} placeholder="Message" rows="5" required/>
          <button className="btn" type="submit">Send Message</button>
          {status && <p className="status">{status}</p>}
        </form>
        <div className="contact-info">
          <h3>Get in touch</h3>
        {/*    <p>Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p> */}
    <p>Email: <a
  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${SITE.email}`}
  target="_blank"
  rel="noopener noreferrer"
>
  {SITE.email}
</a></p>
         <p>Phone/WhatsApp: {SITE.phone}</p>
          

          <div className="socials">
            <a href={SITE.socials.facebook}>Facebook</a><br />
            <a href={SITE.socials.instagram}>Instagram</a><br />
            <a href={SITE.socials.twitter}>Twitter</a><br />
            <a href={SITE.socials.linkedin}>LinkedIn</a><br />
            <a href={SITE.socials.Github}>Github</a>
          </div>
        </div>
      </div>
    </section>
  )
}
