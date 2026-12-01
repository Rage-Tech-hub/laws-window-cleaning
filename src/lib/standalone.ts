import { business, corePostcodes, edgePostcodes, faqs, guarantee, painPoints, reasons, services, steps } from "../data/facts";

/**
 * Builds a genuinely standalone, framework-free landing page:
 * semantic HTML, inline CSS, ~40 lines of vanilla JS, no external requests.
 * This is the Stage 4 artefact the owner can host anywhere.
 */
export function buildStandaloneHtml(): string {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const serviceCards = services
    .map(
      (s) => `<article class="card">
        <h3>${esc(s.name)}</h3>
        <p class="muted">${esc(s.tagline)}</p>
        <ul>${s.included.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`
    )
    .join("\n");

  const painCards = painPoints
    .map(
      (p) => `<article class="card">
        <p class="kicker warn">${esc(p.theme)}</p>
        <blockquote>&ldquo;${esc(p.quote)}&rdquo;<cite>${esc(p.source)}</cite></blockquote>
        <div class="answer"><strong>How we work instead.</strong> ${esc(p.answer)}</div>
      </article>`
    )
    .join("\n");

  const reasonList = reasons.map((r) => `<li><h3>${esc(r.title)}</h3><p>${esc(r.body)}</p></li>`).join("\n");
  const stepList = steps
    .map((s) => `<li><span class="num">${s.n}</span><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p><p class="meta">${esc(s.meta)}</p></li>`)
    .join("\n");
  const faqList = faqs
    .map(
      (f, i) =>
        `<details${i === 0 ? " open" : ""}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
    )
    .join("\n");
  const hoursRows = business.hours.map((h) => `<tr><th scope="row">${h.d}</th><td>${h.h}</td></tr>`).join("");

  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Window Cleaning in Wimbledon &amp; South West London | Laws Window Cleaning</title>
<meta name="description" content="Family-run window, gutter, fascia and conservatory cleaning in Wimbledon, Raynes Park, New Malden and north Surrey. A price agreed before we start and a text the day before every visit. Call ${business.phoneDisplay}.">
<meta name="theme-color" content="#04181f">
<!--
  ============================================================
  LAWS WINDOW CLEANING — SINGLE-FILE LANDING PAGE
  PLACEHOLDERS THE OWNER MUST REPLACE BEFORE LAUNCH:
   1. LOGO ................ header .logo block (marked LOGO PLACEHOLDER)
   2. PHOTOS .............. .photo blocks (marked PHOTO PLACEHOLDER)
   3. REVIEWS ............. #reviews .slot blocks (marked REVIEW PLACEHOLDER)
   4. STREET ADDRESS ...... footer NAP + JSON-LD (must match Google Business Profile)
   5. INSURANCE ........... FAQ 7
   6. GUARANTEE ........... #guarantee — proposed wording, needs owner sign-off
   7. 12-MONTH PRICE HOLD . #offer + FAQ 2 — needs owner sign-off
   8. FORM ENDPOINT ....... the <form> has no action; wire it to an inbox or SMS gateway
   9. BRAND COLOURS ....... :root custom properties (nothing was sampled from a real logo)
  Verified facts are sourced from: ${business.nextdoor}
  ============================================================
-->
<style>
:root{
  --ink:#04181f;--ink2:#072731;--ink3:#0b3543;--aqua:#2fd6c6;--aqua-d:#16b8ab;
  --brick:#c9553b;--amber:#f2a93b;--lime:#a8e05f;--paper:#f7f2e9;--mist:#c6d8de;
  --edge:rgba(169,220,232,.18);--max:1180px;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:84px}
body{margin:0;background:var(--ink);color:var(--paper);font:400 17px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}
a{color:inherit}
h1,h2,h3{line-height:1.05;margin:0 0 .4em;letter-spacing:-.02em}
h1{font-size:clamp(2.2rem,7vw,4rem);font-weight:800}
h2{font-size:clamp(1.7rem,4.6vw,2.8rem);font-weight:800}
h3{font-size:1.15rem;font-weight:700}
p{margin:0 0 1rem}
.wrap{max-width:var(--max);margin:0 auto;padding:0 20px}
section{padding:72px 0}
.light{background:var(--paper);color:var(--ink)}
.light .muted{color:#2c4650}
.muted{color:var(--mist)}
.kicker{font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.24em;text-transform:uppercase;color:var(--aqua);margin:0 0 14px}
.light .kicker{color:var(--brick)}
.kicker.warn{color:var(--brick)}
.grid{display:grid;gap:20px}
@media(min-width:760px){.g2{grid-template-columns:1fr 1fr}.g3{grid-template-columns:repeat(3,1fr)}.g4{grid-template-columns:repeat(4,1fr)}}
.card{border:1px solid var(--edge);border-radius:16px;padding:24px;background:rgba(7,39,49,.6)}
.light .card{background:#fff;border-color:rgba(4,24,31,.12)}
.card ul{margin:0;padding-left:18px}.card li{margin:.4em 0}
.btn{display:inline-flex;align-items:center;gap:8px;border-radius:12px;padding:16px 26px;font-weight:700;font-size:15px;text-decoration:none;border:1px solid transparent;cursor:pointer}
.btn-primary{background:var(--aqua);color:var(--ink)}
.btn-primary:hover{background:#6fe9dc}
.btn-ghost{border-color:var(--edge);color:var(--paper)}
.btn-ghost:hover{border-color:var(--aqua)}
.btn-lg{padding:18px 30px;font-size:16px}
header.top{position:sticky;top:0;z-index:40;background:rgba(4,24,31,.94);backdrop-filter:blur(12px);border-bottom:1px solid var(--edge)}
.top .wrap{display:flex;align-items:center;gap:14px;padding:12px 20px}
.logo{width:40px;height:40px;border-radius:9px;border:1.5px dashed var(--brick);display:grid;place-items:center;font:600 8px/1 ui-monospace,monospace;color:var(--brick);text-align:center;flex:none}
.brand{font-weight:800;font-size:16px;letter-spacing:-.01em}
.brand small{display:block;font:500 10px/1.4 ui-monospace,monospace;letter-spacing:.2em;color:var(--aqua);text-transform:uppercase}
.top .spacer{flex:1}
.top a.tel{font:600 14px/1 ui-monospace,monospace;color:var(--aqua);text-decoration:none;border:1px solid rgba(47,214,198,.4);border-radius:99px;padding:9px 16px}
#hero{padding:64px 0 56px;background:radial-gradient(60% 50% at 15% 0%,rgba(47,214,198,.18),transparent 65%),radial-gradient(50% 50% at 85% 10%,rgba(201,85,59,.14),transparent 60%)}
#hero .grid{align-items:center}
.trust{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:13px;color:var(--mist);margin-top:20px}
.photo{border:1.5px dashed rgba(201,85,59,.55);border-radius:18px;aspect-ratio:4/5;display:grid;place-content:center;text-align:center;padding:24px;background:linear-gradient(160deg,rgba(47,214,198,.12),rgba(4,24,31,.6));font:600 11px/1.7 ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--brick)}
blockquote{margin:14px 0;padding-left:16px;border-left:2px solid var(--brick);font-style:italic;color:var(--mist);font-size:15px}
blockquote cite{display:block;margin-top:8px;font:500 10px/1.5 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:rgba(198,216,222,.5);font-style:normal}
.answer{margin-top:16px;border:1px solid rgba(47,214,198,.3);background:rgba(47,214,198,.07);border-radius:12px;padding:14px;font-size:15px}
.slot{border:2px dashed rgba(201,85,59,.45);border-radius:16px;padding:22px;background:rgba(255,255,255,.55);font-size:14px}
.slot b{display:block;font:600 10px/1.8 ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:var(--brick)}
ol.steps{list-style:none;margin:0;padding:0;counter-reset:s}
ol.steps li{border:1px solid rgba(4,24,31,.12);background:#fff;border-radius:16px;padding:24px}
.num{display:inline-block;font:700 11px/1 ui-monospace,monospace;letter-spacing:.16em;background:var(--ink);color:var(--aqua);border-radius:99px;padding:8px 12px;margin-bottom:14px}
.meta{font:600 10px/1.5 ui-monospace,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--brick);border-top:1px solid rgba(4,24,31,.1);padding-top:12px;margin:0}
ul.reasons{list-style:none;margin:0;padding:0;display:grid;gap:16px}
@media(min-width:760px){ul.reasons{grid-template-columns:1fr 1fr}}
ul.reasons li{border:1px solid var(--edge);border-radius:16px;padding:22px;background:rgba(4,24,31,.5)}
details{border-bottom:1px solid rgba(4,24,31,.14);padding:6px 0}
summary{cursor:pointer;font-weight:700;font-size:17px;padding:12px 0;list-style:none}
summary::-webkit-details-marker{display:none}
summary:before{content:"+ ";color:var(--brick);font-weight:700}
details[open] summary:before{content:"– "}
details p{font-size:15.5px;padding-right:20px}
table{width:100%;border-collapse:collapse;font-size:14.5px}
th,td{text-align:left;padding:9px 0;border-bottom:1px solid var(--edge)}
th{font-weight:600;color:var(--mist)}
td{font-family:ui-monospace,monospace;text-align:right;color:var(--paper)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.chip{border:1px solid rgba(168,224,95,.4);background:rgba(168,224,95,.1);color:var(--lime);border-radius:8px;padding:5px 10px;font:600 12px/1 ui-monospace,monospace}
.chip.edge{border-color:rgba(242,169,59,.4);background:rgba(242,169,59,.1);color:var(--amber)}
form{border:1px solid var(--edge);border-radius:18px;padding:26px;background:rgba(4,24,31,.7)}
label{display:block;font:600 10px/1 ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase;color:var(--aqua);margin:0 0 7px}
input,select{width:100%;padding:14px;border-radius:12px;border:1px solid var(--edge);background:rgba(4,24,31,.8);color:var(--paper);font-size:16px;margin-bottom:16px}
input:focus,select:focus{outline:2px solid var(--aqua);outline-offset:2px}
.note{font-size:12.5px;color:rgba(198,216,222,.6)}
.ok{border:1px solid rgba(168,224,95,.4);background:rgba(168,224,95,.08);border-radius:14px;padding:20px}
footer{border-top:1px solid var(--edge);padding:56px 0 120px;background:var(--ink)}
.sticky{position:fixed;left:0;right:0;bottom:0;z-index:50;display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:rgba(4,24,31,.96);border-top:1px solid rgba(47,214,198,.25);backdrop-filter:blur(12px)}
.sticky a{flex:1;text-align:center;justify-content:center;padding:14px}
@media(min-width:900px){.sticky{display:none}footer{padding-bottom:56px}}
@media(max-width:620px){.top .btn{display:none}.brand small{display:none}.top .wrap{gap:10px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important;animation:none!important}}
</style>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":["LocalBusiness","HomeAndConstructionBusiness"],"name":"Laws window cleaning","telephone":"+447494901712","email":"${business.email}","description":"Family-run window cleaning, gutter cleaning, fascia and soffit cleaning and conservatory cleaning based in Wimbledon, serving south west London and north Surrey.","address":{"@type":"PostalAddress","addressLocality":"Wimbledon, London","addressRegion":"Greater London","addressCountry":"GB"},"areaServed":[{"@type":"Place","name":"Wimbledon SW19"},{"@type":"Place","name":"Raynes Park SW20"},{"@type":"Place","name":"New Malden"},{"@type":"Place","name":"Kingston upon Thames"}],"sameAs":["https://instagram.com/lawswindowcleaning","${business.nextdoor}"],"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"07:00","closes":"16:30"}]}
</script>
</head>
<body>

<header class="top">
  <div class="wrap">
    <div class="logo" aria-hidden="true">LOGO<br>HERE</div>
    <div class="brand">Laws Window Cleaning<small>Wimbledon · SW19</small></div>
    <div class="spacer"></div>
    <a class="tel" href="${business.phoneHref}" data-call="header">${business.phoneDisplay}</a>
    <a class="btn btn-primary" href="#quote">Get my price</a>
  </div>
</header>

<main>

<section id="hero">
  <div class="wrap grid g2">
    <div>
      <p class="kicker">Wimbledon · Raynes Park · New Malden · Kingston</p>
      <h1>Clean windows,<br>on a date you know,<br>at a price agreed first.</h1>
      <p class="muted" style="font-size:18px;max-width:34em">Family-run window, gutter, fascia and conservatory cleaning across south west London and the Surrey border. One person, not a rota — so you get the same face, a text the day before, and no invoice for a visit you never agreed to.</p>
      <p style="display:flex;gap:12px;flex-wrap:wrap;margin-top:26px">
        <a class="btn btn-primary btn-lg" href="#quote">Get my fixed price</a>
        <a class="btn btn-ghost btn-lg" href="${business.phoneHref}" data-call="hero">${business.phoneDisplay}</a>
      </p>
      <div class="trust">
        <span>&#10003; Family run, owner-operated</span>
        <span>&#10003; Mon–Sat, 07:00–16:30</span>
        <span>&#10003; Recommended by name on Nextdoor</span>
      </div>
    </div>
    <div class="photo">Photo placeholder<br><br>Replace with a real<br>job photo from<br>the SW19 round</div>
  </div>
</section>

<section id="pain">
  <div class="wrap">
    <p class="kicker">What actually goes wrong</p>
    <h2>We read the bad reviews of other window cleaners.</h2>
    <p class="muted" style="max-width:44em">Not ours — we do not have any yet, and we will not pretend otherwise. These are real, public complaints left about other firms covering the same streets. They are why this page promises what it promises.</p>
    <div class="grid g2" style="margin-top:36px">${painCards}</div>
  </div>
</section>

<section id="services" class="light">
  <div class="wrap">
    <p class="kicker">What we clean</p>
    <h2>Four jobs, one visit.</h2>
    <div class="grid g2" style="margin-top:36px">${serviceCards}</div>
    <p class="muted" style="margin-top:26px;font-size:15px"><strong>No price is published here on purpose.</strong> This business has never published a price and we will not invent a &ldquo;from&rdquo; figure. Send your postcode and you get a real fixed price by text.</p>
  </div>
</section>

<section id="reviews">
  <div class="wrap">
    <p class="kicker">Social proof</p>
    <h2>We are not going to invent five-star reviews.</h2>
    <p class="muted" style="max-width:44em">Competitors in this market show 21, 205 and 400+ reviews. This business has 4 Nextdoor Faves and a neighbour who recommended it by name. That is the honest position — and these slots are waiting for the real thing.</p>
    <div class="grid g3" style="margin-top:32px">
      <div class="slot"><b>Review placeholder 1</b>Paste the customer's exact words here.<br>First name + initial · area · job · platform · date</div>
      <div class="slot"><b>Review placeholder 2</b>Paste the customer's exact words here.<br>First name + initial · area · job · platform · date</div>
      <div class="slot"><b>Review placeholder 3</b>Paste the customer's exact words here.<br>First name + initial · area · job · platform · date</div>
    </div>
    <div class="card" style="margin-top:24px">
      <h3>What is real and checkable today</h3>
      <ul>
        <li>Listed on Nextdoor as Laws window cleaning, London — hours, phone and email published.</li>
        <li>Recommended by name in a neighbour's reply to a local recommendation thread.</li>
        <li>4 Faves from neighbours on the Nextdoor business page.</li>
        <li>Described in the owner's own words as a family-run business cleaning windows around Surrey.</li>
      </ul>
      <p class="note">Source: ${business.nextdoor}</p>
    </div>
  </div>
</section>

<section id="why" class="light">
  <div class="wrap">
    <p class="kicker">Why choose us</p>
    <h2>A one-man round beats a rota.</h2>
    <ul class="reasons" style="margin-top:32px">${reasonList}</ul>
  </div>
</section>

<section id="how">
  <div class="wrap">
    <p class="kicker">How it works</p>
    <h2>Three steps. No home visit needed.</h2>
    <ol class="steps grid g3" style="margin-top:32px">${stepList}</ol>
  </div>
</section>

<section id="offer" class="light">
  <div class="wrap grid g2">
    <div>
      <p class="kicker">The core offer</p>
      <h2>Fixed-price first clean, agreed before we start.</h2>
      <p>Tell us the postcode and what needs doing. You get a fixed price back by text — no visit needed for most houses. If you book, that price is locked for 12 months and we text you the day before every round.</p>
      <p class="note">OWNER SIGN-OFF REQUIRED for the 12-month price lock before this goes live.</p>
      <p><a class="btn btn-primary btn-lg" href="#quote">Start with a price</a></p>
    </div>
    <div id="guarantee" class="card">
      <p class="kicker">Risk reversal</p>
      <h3>${esc(guarantee.title)}</h3>
      <ul>${guarantee.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
      <p class="note">PROPOSED wording. Publish only once the owner agrees to honour it.</p>
    </div>
  </div>
</section>

<section id="coverage">
  <div class="wrap grid g3">
    <div class="card">
      <h3>On the regular round</h3>
      <div class="chips">${corePostcodes.map((p) => `<span class="chip">${p}</span>`).join("")}</div>
      <p class="muted" style="margin-top:14px;font-size:14px">We are in these streets most weeks. Quotes usually come back the same working day.</p>
    </div>
    <div class="card">
      <h3>Edge of the patch</h3>
      <div class="chips">${edgePostcodes.map((p) => `<span class="chip edge">${p}</span>`).join("")}</div>
      <p class="muted" style="margin-top:14px;font-size:14px">We can usually fit these in around the main round. Ask and we will confirm.</p>
    </div>
    <div class="card">
      <h3>Opening hours</h3>
      <table>${hoursRows}</table>
    </div>
  </div>
</section>

<section id="faq" class="light">
  <div class="wrap">
    <p class="kicker">Straight answers</p>
    <h2>The questions the reviews raised.</h2>
    <div style="margin-top:28px;max-width:52em">${faqList}</div>
  </div>
</section>

<section id="quote">
  <div class="wrap grid g2">
    <div>
      <p class="kicker">Get a price</p>
      <h2>Four boxes. One fixed price back.</h2>
      <p class="muted">We price most houses from the postcode and the property type — no home visit, no salesman, no obligation. If we cannot help, we will tell you that too.</p>
      <ul class="muted" style="font-size:15px">
        <li>Same working day reply, Mon–Sat before 16:30</li>
        <li>No call-out fee, no minimum</li>
        <li>We reply by text, so you have it in writing</li>
      </ul>
    </div>
    <div>
      <form id="quoteform" novalidate>
        <label for="name">Your name</label>
        <input id="name" name="name" autocomplete="name" required>
        <label for="phone">Mobile</label>
        <input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required>
        <label for="postcode">Postcode</label>
        <input id="postcode" name="postcode" autocomplete="postal-code" required>
        <label for="service">What needs doing</label>
        <select id="service" name="service">${services.map((s) => `<option>${esc(s.name)}</option>`).join("")}<option>Windows + gutters together</option><option>Something else / not sure</option></select>
        <button class="btn btn-primary btn-lg" type="submit" style="width:100%;justify-content:center">Send my request</button>
        <p class="note" style="margin:14px 0 0">FORM NOT WIRED. Add an action or an onsubmit handler that posts to your inbox or SMS service. Or just call ${business.phoneDisplay}.</p>
      </form>
      <div id="thanks" class="ok" hidden>
        <h3 style="margin-bottom:8px">Got it.</h3>
        <p style="margin:0">We will text your fixed price to the number you gave us, the same working day. Want it faster? Call <a href="${business.phoneHref}">${business.phoneDisplay}</a>.</p>
      </div>
    </div>
  </div>
</section>

</main>

<footer>
  <div class="wrap">
    <h2 style="max-width:20em">Your windows will get dirty again. The waiting around is optional.</h2>
    <p style="display:flex;gap:12px;flex-wrap:wrap;margin:24px 0 44px">
      <a class="btn btn-primary btn-lg" href="#quote">Get my fixed price</a>
      <a class="btn btn-ghost btn-lg" href="${business.phoneHref}" data-call="footer">${business.phoneDisplay}</a>
    </p>
    <div class="grid g3">
      <div>
        <p class="kicker">Business</p>
        <p><strong>Laws window cleaning</strong><br>Wimbledon<br>London<br>United Kingdom</p>
        <p class="note">STREET ADDRESS MISSING — must match the Google Business Profile exactly.</p>
      </div>
      <div>
        <p class="kicker">Contact</p>
        <p><a href="${business.phoneHref}" data-call="footer-nap">${business.phoneDisplay}</a><br>
        <a href="mailto:${business.email}">${business.email}</a><br>
        <a href="https://instagram.com/lawswindowcleaning" rel="noopener">@lawswindowcleaning</a></p>
      </div>
      <div>
        <p class="kicker">Hours</p>
        <p>Monday to Saturday 07:00–16:30<br>Sunday closed</p>
      </div>
    </div>
  </div>
</footer>

<div class="sticky">
  <a class="btn btn-ghost" href="${business.phoneHref}" data-call="sticky">Call now</a>
  <a class="btn btn-primary" href="#quote">Get my fixed price</a>
</div>

<script>
// Minimal JS: form confirmation + conversion events pushed to dataLayer.
window.dataLayer = window.dataLayer || [];
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[data-call]');
  if (a) window.dataLayer.push({ event: 'call_click', location: a.getAttribute('data-call') });
});
document.getElementById('quoteform').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = e.currentTarget;
  var get = function (id) { return f.querySelector('#' + id).value.trim(); };
  if (!get('name') || get('phone').length < 9 || !get('postcode')) {
    alert('Please fill in your name, mobile and postcode.');
    return;
  }
  // TODO(owner/dev): POST these fields to your inbox or SMS gateway here.
  window.dataLayer.push({
    event: 'generate_lead',
    service: get('service'),
    postcode_area: get('postcode').toUpperCase().split(' ')[0]
  });
  f.hidden = true;
  document.getElementById('thanks').hidden = false;
});
</script>
</body>
</html>`;
}

export function downloadStandalone() {
  const blob = new Blob([buildStandaloneHtml()], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "laws-window-cleaning-landing.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}