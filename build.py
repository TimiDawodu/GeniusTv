"""Build stand-alone documents with shared navigation and motion hooks."""
from pathlib import Path
public = Path(__file__).parent / 'public'
routes = {'':'Home','about':'About','shows':'Shows','work':'Work','appearances':'Appearances',
          'advertise':'Advertise / Sponsor','contact':'Contact us','take-down':'Content take down request',
          'streetpinions':'StreetPinions','the-convo':'The Convo','the-issues':'The Issues'}
arrow = '''<svg class="arrow" viewBox="0 0 187 181" aria-hidden="true"><path d="M76 1 186 70 184 110 79 180 61 142 160 99 1 113 1 72 158 78 58 43Z"/></svg>'''
# Use the same Anton outlines with a custom barred I as the standalone favicon.
letters = (public/'mark.svg').read_text().split('<path',1)[1].split('</g>')[0]
brand = f'<svg class="brand" viewBox="0 0 240 215" role="img" aria-label="Genius"><path{letters}</svg>'
clock = '<aside><time></time><span>Nigerian TV<br>in our words</span></aside>'
def link(key,label=None,cls=''):
    return f'<a class="{cls}" href="/{key+"/" if key else ""}">{label or routes[key]}</a>'
def picture(i,alt=''):
    alt=alt or {'convo-camera':'Two people in conversation on a camera monitor.', 'streetpinions':'A StreetPinions presenter interviews a woman in red.', 'made-in-nigeria':'A man shares his views with a Genius TV interviewer.', 'presenter':'A presenter in purple speaks to camera beside yellow buses.'}.get(i,'')
    return f'<img src="/{i}.webp" alt="{alt}" loading="lazy">'
def display(text):
    return '<span>' + '</span><span>'.join(text.split('|'))+'</span>'
def intro(text,title,copy='',cls=''):
    return f'''<section class="intro grid {cls}"><h1>{display(text)}</h1>
    <a class="down" href="#more" aria-label="Continue">{arrow}</a>
    <div class="info"><h2>{title}</h2><p>{copy}</p></div></section>'''
def film():
    return '''<video class="loop" autoplay muted playsinline loop poster="/hero-start.webp" src="/loop.mp4" aria-hidden="true"></video>
    <button class="play" aria-label="Watch The Issues"><span aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M6 4.5a1 1 0 0 1 1.52-.85l12.4 7.5a1 1 0 0 1 0 1.7l-12.4 7.5A1 1 0 0 1 6 19.5Z"/></svg><small>Play</small></span></button>'''
def hero():
    heading=f'''<div class="title"><svg viewBox="0 0 1200 306" class="wide" aria-hidden="true">
    <text x="0" y="141" textLength="808" lengthAdjust="spacingAndGlyphs">NIGERIAN TV,</text>
    <text x="0" y="294" textLength="1200" lengthAdjust="spacingAndGlyphs">OUT OF THE ORDINARY</text></svg>
    <svg class="phone" viewBox="0 0 940 462" aria-hidden="true">
    <text x="0" y="138" textLength="937" lengthAdjust="spacingAndGlyphs">NIGERIAN TV,</text>
    <text x="0" y="292" textLength="795" lengthAdjust="spacingAndGlyphs">OUT OF THE</text>
    <text x="0" y="446" textLength="748" lengthAdjust="spacingAndGlyphs">ORDINARY</text></svg>{arrow}</div>'''
    return f'''<section class="hero"><div class="stage">{film()}
    <h1 class="sr">Nigerian TV, out of the ordinary.</h1>
    <div aria-hidden="true" class="panel white">{heading}</div>
    <div class="panel red"><div aria-hidden="true">{heading}</div>
    <div class="note"><h2>Genius TV brings Nigeria out of the ordinary to your screen.</h2>
    <p>Genius TV is an online TV station covering Nigerian people, places, lifestyle, politics, culture, entertainment, and more.</p></div></div>
    <div aria-hidden="true" class="panel orange grid">{heading}</div></div></section>'''
shows={'the-issues':('issues','Public affairs','The Issues looks at the public debates shaping Nigeria. In this episode, an activist responds to questions about the right to protest during Nnamdi Kanu’s trial.'),
       'streetpinions':('streetpinions','Vox pop','StreetPinions gives everyday Nigerians the microphone to speak their minds on politics, social issues and trending topics in Nigeria and beyond.'),
       'the-convo':('convo-camera','Sit-down interviews','On The Convo, we sit down with experts and people who work in the field. They explain what they do, what they’ve learned and what people often get wrong about their work.')}
def feature(key):
    img,tag,copy=shows[key]
    return f'''<article class="feature">{picture(img)}<div><h2>{routes[key]}</h2><p>{tag}</p></div>
    <div><p>{copy}</p>{link(key,'Explore show ↗','cta')}</div></article>'''
def collection():
    return '''<section class="collection"><h2>Our Content</h2><div class="tiles">'''+''.join(
        link(key,picture(src)+title) for key,src,title in [('streetpinions','streetpinions','StreetPinions'),('the-convo','convo-camera','The Convo'),
        ('the-issues','issues','The Issues'),('appearances','presenter','Get on Genius TV')])+'</div></section>'
def bands():
    return '<section class="bands">'+''.join(link(k,arrow+label+arrow) for k,label in [('contact','Contact us'),('advertise','Sponsor'),('appearances','Get on TV')])+'</section>'
def home():
    return hero()+f'''<section class="manifest"><div class="statement"><h2>Nigerian<br>stories.<br>Real voices.</h2>
    <div><h3>What’s everyone talking about?</h3><p>We follow the conversations shaping life in Nigeria, from the cost of a bus ride to the next big sound out of Lagos.</p>{link('shows','Our shows ↗','cta')}</div>
    <div class="ticker">Politics　　 Culture　　 Lifestyle　　 Entertainment　　 People　　 Places　　 Politics　　 Culture　　 Lifestyle</div></div></section>
    <section class="place">{picture('made-in-nigeria')}<h2>Made in<br>Nigeria</h2><div><h3>On the street, in the studio and everywhere in between.</h3>{link('about','About us ↗','cta')}</div></section>
    <section class="split"><h2>Meet the<br>shows</h2><div>{link('the-issues',picture('issues')+'The Issues')}{link('streetpinions',picture('streetpinions')+'StreetPinions')}{link('the-convo',picture('convo-camera')+'The Convo')}</div></section>'''+collection()+bands()
def about():
    return intro('Ready for|Genius TV?|We are!','We’re an online TV station covering Nigerian life, one conversation at a time.',
      'People, places, politics, entertainment and culture. We put the people who live the story in front of the camera.','about')+'''
      <section id="more" class="place">'''+picture('still3')+'''<h2>Our<br>approach</h2><div><h3>Start with a question. Give people room to answer.</h3></div></section>'''+''.join(
      f'<section class="chapter"><div><h2>{heading}</h2><p>{text}</p></div>{picture(img)}<b>0{i}</b></section>'
      for i,(heading,text,img) in enumerate([('People','On StreetPinions, everyday Nigerians share their views on the issues affecting their lives.','streetpinions'),('Places','Markets, bus stops and neighbourhood streets are our locations.','still1'),('Culture','On The Convo, experts and practitioners share what they’ve learned from working in their fields.','convo-camera')],1))+bands()
def work():
    roles=[
        ('Interviewer / Vox Pop Host','In person in Lagos · Flexible shoot dates','Ask people on the street about politics, culture and everyday life. Bring a short on-camera introduction to your application.','Z95Wvo'),
        ('Videographer','Lagos · Project-based','Film on location and in the studio, working with the production team on framing, lighting and sound.','zEx4lR'),
        ('Mobile Videographer','Lagos · On location','Capture interviews and events on a smartphone and deliver organised footage to the edit team.','q5ZgoG'),
        ('Video Editor','Full-time · Hybrid or remote','Edit interviews, documentaries and podcasts. The role calls for at least three years of experience and a showreel.','q490ld'),
        ('Mobile Video Editor','Lagos · Remote editing may be possible','Turn raw footage into short videos for social media, with clear captions, clean audio and tight cuts.','5XBoRo'),
        ('Live Streaming Operator','Lagos · Project-based','Set up live broadcasts, test the feeds and monitor video and sound throughout each stream.','LDZjV1')]
    html='<section class="jobs grid"><h1>Work with us</h1><h2>Genius TV</h2>'
    for i,(name,location,summary,form) in enumerate(roles):
        if i==1: html+='<h2>Related roles at Genius Creative Brands</h2>'
        html+=f'<article><div><h3>{name}</h3><p>{location}</p></div><p>{summary}</p><a class="cta" href="https://tally.so/r/{form}" target="_blank" rel="noopener" aria-label="Apply for {name} in a new tab">Apply</a></article>'
    return html+'<a class="all-jobs" href="https://geniuscreativebrands.notion.site/2026-Openings-At-Genius-Creative-Brands-3335c239236e800ca5b5face6cef556d" target="_blank" rel="noopener">All 2026 openings at Genius Creative Brands</a></section>'

def show(key):
    img,tag,copy=shows[key]
    if key=='the-issues':
        return f'''<section class="episode grid"><h1>The Issues</h1><div class="episode-layout">
        <iframe src="https://player.vimeo.com/video/1255008674?dnt=1" title="The Issues — Nnamdi Kanu’s trial and the right to protest" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
        <div><h2>{tag}</h2><p>{copy}</p><a class="cta" href="https://vimeo.com/1255008674" target="_blank" rel="noopener">Watch on Vimeo</a></div>
        </div></section>'''+feature('streetpinions')+bands()
    reach='<p class="reach">The Genius TV channel has received over 4 million views.</p>' if key=='streetpinions' else ''
    other='the-convo' if key=='streetpinions' else 'the-issues'
    return f'''<section class="work">{picture(img)}<h1>{routes[key]}</h1></section>
    <section class="detail grid"><h2>{tag}</h2><div><h3>{copy}</h3>{reach}{link('appearances','Apply to appear ↗','cta')}
    <button class="cta watch">Play station reel</button></div></section>'''+feature(other)+bands()
forms={
 'appearances':('Get on|Genius TV','Have a story to tell?','Tell us who you are and what you’d like to talk about.','Your story','Request an appearance'),
 'advertise':('Advertise|or sponsor','Reach Nigerians watching at home and abroad.','Tell us about your brand, your audience and your campaign dates.','Campaign brief','Send proposal'),
 'contact':('Contact|us','What’s on your mind?','For feedback, story tips and general enquiries, write to our team.','Message','Send message'),
 'take-down':('Content|take down|request','Request a review of published content.','Identify the material, explain your connection to it and tell us what you want reviewed.','Reason for removal and relevant timestamps','Submit request')}
def form(key):
    text,title,copy,label,action=forms[key]
    extra={'appearances':'<label>Show<select name="topic"><option>StreetPinions</option><option>The Convo</option><option>The Issues</option></select></label>',
    'advertise':'<label>Brand or organisation<input name="topic" required maxlength="180"></label>',
    'take-down':'<label>Content URL<input name="topic" type="url" required maxlength="900"></label>'}.get(key,'')
    return intro(text,title,copy,'form-head')+f'''<section class="form" id="more"><h2>{action}</h2>
    <form method="post" action="/requests"><input type="hidden" name="kind" value="{key}">
    <label>Full name<input name="name" required autocomplete="name" maxlength="120"></label>
    <label>Email<input name="email" type="email" autocomplete="email" required maxlength="254"></label>{extra}
    <label>{label}<textarea name="message" rows="4" required maxlength="5000"></textarea></label>
    <p>Genius TV stores these details to review and respond to your request.</p>
    <button class="cta">{action} ↗</button><p role="status"></p></form></section>'''
def page(key,body):
    nav=''.join(link(k,arrow+routes[k]) for k in list(routes)[:7])
    return f'''<!doctype html><html lang="en-NG"><head><meta charset="utf-8">
    <title>{routes[key]} — Genius TV</title><meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="description" content="Genius TV | {routes[key]} — Nigerian people, places, lifestyle, politics, culture and entertainment.">
    <meta name="theme-color" content="#760000">
    <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 64x64 128x128 256x256">
    <link rel="icon" type="image/png" sizes="16x16" href="/genius-v5-16.png">
    <link rel="icon" type="image/png" sizes="32x32" href="/genius-v5-32.png">
    <link rel="icon" type="image/png" sizes="48x48" href="/genius-v5-48.png">
    <link rel="icon" type="image/svg+xml" sizes="any" href="/genius-v5.svg">
    <link rel="apple-touch-icon" sizes="180x180" href="/genius-v5-180.png">
    <link rel="manifest" href="/genius-v5.webmanifest">
    <link rel="preload" href="/crossten-bold.woff" as="font" type="font/woff" crossorigin><link rel="preload" href="/anton.ttf" as="font" type="font/ttf" crossorigin>
    <link rel="stylesheet" href="/style.css"><script defer src="/app.js"></script></head>
    <body><a class="skip" href="#main">Skip to content</a>
    <header class="rail"><a aria-label="Genius TV home" href="/">{brand}</a>
    <button id="toggle" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><i></i><i></i></button>
    <button id="scroll">Scroll for more</button></header>
    <div id="menu" inert><div class="links grid"><nav>{nav}</nav>{link('take-down')}</div>{picture('still3')}</div>
    {clock}<main id="main">{body}</main>
    <footer class="grid"><a href="/" aria-label="Genius TV home">{brand}</a>
    <div><p>Explore</p>{''.join(link(k) for k in list(routes)[:4])}</div>
    <div><p>Get involved</p>{''.join(link(k) for k in list(routes)[4:8])}</div>
    <small>Copyright © Genius TV 2026</small>{link('contact','Say hello ↗','hello')}</footer>
    <dialog aria-label="Genius TV station reel"><button>Close ×</button>
    <video controls playsinline preload="none" src="/reel.mp4" aria-label="Genius TV montage with instrumental music"></video></dialog>
    <div class="wipe" aria-hidden="true">{brand}</div></body></html>'''
content={'':home(),'about':about(),'work':work(),'shows':intro('Meet the|shows','Street interviews, studio conversations and public affairs.','Watch StreetPinions, The Convo and The Issues.','shows')+'<div id="more">'+''.join(map(feature,shows))+'</div>'+bands()}
content.update({k:show(k) for k in shows})
content.update({k:form(k) for k in forms})
for key,body in content.items():
    folder=public/key
    folder.mkdir(exist_ok=True)
    (folder/'index.html').write_text(page(key,body).replace("↗",'<span class="diagonal">↗</span>'),encoding='utf8')
