'use client'
import type {FormEvent} from 'react'

function Photo({media, className = ''}: {
  media: unknown
  className?: string
}) {
  if (!media || typeof media !== 'object') return null
  const image = media as {url?: string; alt?: string}
  if (!image.url) return null
  return <img src={image.url}
    alt={image.alt || ''}
    className={className} />
}

type GalleryItem = {
  image?: unknown
  title?: string
  description?: string
}

export default function Demo({
  headline, intro, slogan,
  heroImage, logo, contractorImage, gallery
}: {
  headline: string
  intro: string
  slogan: string
  heroImage?: unknown
  logo?: unknown
  contractorImage?: unknown
  gallery?: unknown
}){function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const out=e.currentTarget.querySelector('output');if(out)out.textContent='Demo validated. Nothing has been submitted.'}return <><header><div className="brand"><Photo media={logo} className="site-logo"/>SUCCESS <span>SOLUTION</span> EXPERT</div><nav><a href="#services">Services</a><a href="#how">How it works</a><a href="#partners">Join as a pro</a></nav></header><main><section className="hero"><Photo media={heroImage} className="hero-photo"/><div className="eyebrow">FLORIDA & GEORGIA · PROPOSED SERVICE AREA</div><h1>{headline}</h1><p>{intro}</p><a className="btn" href="#booking">Request a service</a> <a className="btn secondary" href="#partners">Become a partner</a></section><section id="services"><h2>What can we help you with?</h2><div className="grid"><article className="tile"><div className="symbol">🔑</div><h3>Emergency lockout</h3><p>Request help accessing your home when authorized.</p><a href="#booking" onClick={()=>{const el=document.getElementById("service") as HTMLSelectElement;el.value="Lockout"}}>Request help →</a></article><article className="tile"><div className="symbol">🚪</div><h3>Door & lock repair</h3><p>Connect with a professional for damaged doors and locks.</p><a href="#booking" onClick={()=>{const el=document.getElementById("service") as HTMLSelectElement;el.value="Door repair"}}>Request help →</a></article><article className="tile"><div className="symbol">💧</div><h3>Plumbing</h3><p>Find appropriately licensed plumbing businesses for leaks and repairs.</p><a href="#booking" onClick={()=>{const el=document.getElementById("service") as HTMLSelectElement;el.value="Plumbing"}}>Request help →</a></article><article className="tile"><div className="symbol">🔧</div><h3>Handyman services</h3><p>Get help with eligible everyday maintenance tasks.</p><a href="#booking" onClick={()=>{const el=document.getElementById("service") as HTMLSelectElement;el.value="Handyman"}}>Request help →</a></article></div></section>{Array.isArray(gallery) && gallery.length > 0 && (
          <section className="photo-gallery">
            <h2>Our services in pictures</h2>
            <div className="gallery-grid">
              {(gallery as GalleryItem[]).map((item, i) => (
                <article className="tile" key={i}>
                  <Photo media={item.image}/>
                  {item.title && <h3>{item.title}</h3>}
                  {item.description && <p>{item.description}</p>}
                </article>
              ))}
            </div>
          </section>
        )}<section id="how"><h2>Three simple steps</h2><div className="grid"><div className="tile"><h3>01 / Tell us what happened</h3><p>Choose your service and location.</p></div><div className="tile"><h3>02 / Connect with a pro</h3><p>An available independent provider reviews your request and gives you a quote.</p></div><div className="tile"><h3>03 / Approve and complete</h3><p>Agree to the price before work begins and confirm completion.</p></div></div></section><section><div className="notice">Evaluation prototype — no live dispatch, payments or provider availability. Please use fictional information only.</div><div className="forms"><form id="booking" onSubmit={submit}><h2>Request a service</h2><label htmlFor="service">Service</label><select id="service" required><option>Lockout</option><option>Door repair</option><option>Plumbing</option><option>Handyman</option></select><label htmlFor="zip">ZIP code</label><input id="zip" pattern="[0-9]{5}" placeholder="32801" required/><label htmlFor="urgency">When do you need help?</label><select id="urgency"><option>As soon as possible</option><option>Today</option><option>Schedule later</option></select><label htmlFor="details">Job details (optional)</label><textarea id="details" rows={3}></textarea><button>Preview request</button><output aria-live="polite"></output></form><form id="partners" onSubmit={submit}><Photo media={contractorImage} className="contractor-photo"/><h2>Earn on your schedule</h2><p>Independent service businesses can choose their availability and accept suitable jobs.</p><label htmlFor="business">Business name</label><input id="business" required placeholder="Example Repair LLC"/><label htmlFor="trade">Trade</label><select id="trade"><option>Locksmith</option><option>Plumber</option><option>Handyman</option><option>Door repair</option></select><label htmlFor="state">Service area</label><select id="state"><option>Florida</option><option>Georgia</option></select><label htmlFor="email">Business email (demo)</label><input id="email" type="email" required placeholder="pro@example.com"/><button>Preview application</button><output aria-live="polite"></output></form></div></section></main><footer><strong>Success Solution Expert</strong><p>{slogan}</p><small>Proposed independent service referral marketplace. Providers are responsible for their work, quotes and applicable licenses. Service availability is not guaranteed. For immediate threats to life or safety, call 911. Prototype only; no information is transmitted or stored.</small></footer></>}