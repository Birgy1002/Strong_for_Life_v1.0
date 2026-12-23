"""Original 2D motion study for SlimBeam squat 6-1.
No manufacturer image assets. Deterministic two-segment legs, fixed feet, slow loop.
"""
from pathlib import Path
import math
import fitz
from PIL import Image, ImageDraw, ImageFont
import numpy as np
W,H=540,462
OUT=Path(__file__).parent
BG='#f5f4ee'; FLOOR='#e9e9df'; GREEN='#477b6b'; DARK='#223d36'
SKIN='#d8a58d'; OUTLINE='#37433e'
def f(v): return f'{v:.2f}'
def pt(p):return f'{f(p[0])} {f(p[1])}'
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def mul(a,x):return (a[0]*x,a[1]*x)
def sub(a,b):return add(a,mul(b,-1))
def unit(a):
    d=math.hypot(*a);return (a[0]/d,a[1]/d)
def normal(a):return (-a[1],a[0])
def line(a,b,stroke,width=1,extra=''):
    return f'<path d="M {pt(a)} L {pt(b)}" stroke="{stroke}" stroke-width="{width}" fill="none" stroke-linecap="round" {extra}/>'
def path(d,fill,stroke='none',width=1):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'
def circle(p,r,fill,stroke='none',width=1):
    return f'<circle cx="{f(p[0])}" cy="{f(p[1])}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{width}"/>'
def ellipse(p,rx,ry,fill):
    return f'<ellipse cx="{f(p[0])}" cy="{f(p[1])}" rx="{rx}" ry="{ry}" fill="{fill}"/>'
def trans(p,x,y):return add(p,(x,y))
def angle_vec(theta,length):return (math.sin(theta)*length,-math.cos(theta)*length)

# Draw a smooth tapering leg with exact thigh/shin lengths.
def knee_for(hip,ankle,thigh=73,shin=72):
    delta=sub(ankle,hip);dist=math.hypot(*delta)
    a=(thigh*thigh-shin*shin+dist*dist)/(2*dist)
    hh=math.sqrt(max(0,thigh*thigh-a*a))
    u=unit(delta);v=(u[1],-u[0])
    return add(add(hip,mul(u,a)),mul(v,hh))

def limb(a,b,c,widths,fill,outline,highlight=None):
    ua=unit(sub(b,a)); ub=unit(sub(c,b))
    n1=normal(ua);n2=normal(ub)
    nmid=unit(add(n1,n2))
    r0,r1,r2=widths
    # Rounded continuous contour through the middle joint.
    a1=add(a,mul(n1,r0)); b1=add(b,mul(nmid,r1)); c1=add(c,mul(n2,r2))
    a2=sub(a,mul(n1,r0)); b2=sub(b,mul(nmid,r1)); c2=sub(c,mul(n2,r2))
    # Mid-thigh/forearm points provide a natural taper, not linked circles.
    q1=add(a,mul(ua,0.42*math.hypot(*sub(b,a))))
    q2=add(b,mul(ub,0.48*math.hypot(*sub(c,b))))
    p11=add(q1,mul(n1,r0*.88+r1*.12));p12=sub(q1,mul(n1,r0*.88+r1*.12))
    calf=max(r1*.92,r2*1.35)
    p21=add(q2,mul(n2,calf));p22=sub(q2,mul(n2,calf))
    tangent=unit(add(ua,ub))
    d=f'M {pt(a1)} C {pt(p11)} {pt(sub(b1,mul(tangent,10)))} {pt(b1)} C {pt(add(b1,mul(tangent,10)))} {pt(p21)} {pt(c1)} Q {pt(add(c,mul(ub,5)))} {pt(c2)} C {pt(p22)} {pt(add(b2,mul(tangent,9)))} {pt(b2)} C {pt(sub(b2,mul(tangent,9)))} {pt(p12)} {pt(a2)} Q {pt(sub(a,mul(ua,8)))} {pt(a1)} Z'
    result=path(d,fill,outline,1.35)
    return result

def shoe(ankle,far=False):
    x,y=ankle
    return f'<g transform="translate({x:.2f} {y:.2f})">'+path(
       'M -10 -10 Q -2 -5 5 -10 L 13 -5 Q 22 -1 28 1 Q 35 1 36 7 L 36 10 L -13 10 Q -16 8 -15 4 Z',
       '#e5e2d5' if far else '#f7f5eb','#515e57',1.6)+path('M -15 7 L 35 7 L 36 10 L -13 10 Q -16 9 -15 7 Z','#50645b')+path('M 2 -6 L 15 -2 M 7 -8 L 20 -3','none','#78877b',1.4)+'</g>'

def woman_head(shoulder,tilt):
    cx=shoulder[0]+8+9*math.sin(tilt);cy=shoulder[1]-31
    # Neck, profile, bun and ear are hand-drawn original contours.
    neck=path(f'M {f(shoulder[0]-7)} {f(shoulder[1]-8)} L {f(cx-5)} {f(cy+10)} L {f(cx+8)} {f(cy+12)} L {f(shoulder[0]+9)} {f(shoulder[1]-2)} Z','#d8a58d','#855e4e',1)
    g=f'<g transform="translate({f(cx)} {f(cy)})">'
    g+=ellipse((-15,-12),9,10,'#665b53')
    g+=path('M -14 11 Q -23 1 -20 -11 Q -17 -23 -5 -24 Q 9 -26 15 -15 Q 18 -9 15 -3 L 20 2 Q 19 5 15 5 L 15 11 Q 11 17 2 17 L -7 13 Z','#dda98f','#855e4e',1.2)
    g+=path('M -12 11 Q -22 5 -22 -8 Q -23 -21 -7 -25 Q 8 -29 15 -17 L 17 -10 Q 9 -14 3 -18 Q -3 -12 -10 -8 L -8 3 Q -9 8 -12 11 Z','#665b53','#4e463e',1.1)
    g+=path('M -17 -13 Q -9 -21 3 -20','none','#91867b',1.4)
    g+=ellipse((-10,-1),3.7,5.1,'#d59d85')
    g+=path('M -11 1 Q -8 -2 -8 2','none','#a77260',.8)
    g+=path('M 9 -5 L 13 -5 M 11 11 L 15 10','none','#795b50',.9)
    g+=circle((11,-4),1.0,'#514842')
    g+='</g>'
    return neck+g

def motion(progress):
    # Hip travel and torso pitch. Feet remain planted.
    hip=(367-59*progress,273+68*progress)
    ankle=(371,414)
    tilt=math.radians(3+30*progress)
    shoulder=add(hip,angle_vec(tilt,79))
    arm=math.radians(17+15*progress)
    elbow=add(shoulder,(-math.sin(arm)*36,math.cos(arm)*36))
    wrist=add(elbow,(-math.sin(arm+0.12)*34,math.cos(arm+0.12)*34))
    grip=add(wrist,(-math.sin(arm+0.12)*6,math.cos(arm+0.12)*6))
    return hip,ankle,tilt,shoulder,elbow,wrist,grip

def draw_scene(progress,phase):
    hip,ankle,tilt,shoulder,elbow,wrist,grip=motion(progress)
    far=(-11,-3);near=(4,0)
    Hf,Af,Sf,Ef,Wf,Gf=[add(q,far) for q in (hip,ankle,shoulder,elbow,wrist,grip)]
    Hn,An,Sn,En,Wn,Gn=[add(q,near) for q in (hip,ankle,shoulder,elbow,wrist,grip)]
    Kf=knee_for(Hf,Af);Kn=knee_for(Hn,An)
    # Both low-pulley cables are tensioned along their actual line of action.
    p1=(170,394);p2=(179,399)
    d=[]
    d.append(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">')
    d.append('''<defs>
      <linearGradient id="wood" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#b58c61"/><stop offset=".45" stop-color="#d0aa7c"/><stop offset="1" stop-color="#aa7d50"/></linearGradient>
      <linearGradient id="top" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#315f53"/><stop offset="1" stop-color="#659483"/></linearGradient>
      <linearGradient id="pants" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#273b37"/><stop offset="1" stop-color="#4b615b"/></linearGradient>
      <linearGradient id="farPants" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#3b514b"/><stop offset="1" stop-color="#60736b"/></linearGradient>
    </defs>''')
    d.append(f'<rect width="{W}" height="{H}" fill="{BG}"/>')
    # Generous empty space and floor plane for unambiguous reading on a phone.
    d.append('<rect x="0" y="426" width="540" height="36" fill="#e7e8e0"/>')
    d.append('<path d="M 57 426 H 492" stroke="#a5afa3" stroke-width="1.25" fill="none"/>')
    d.append(ellipse((151,425),38,4,'#c7c9be'))
    d.append(ellipse((379,425),58,4,'#c7c9be'))
    # Simplified wooden cable tower, wall side on left, lowest adjustable carriage.
    d.append('<rect x="113" y="47" width="34" height="379" rx="6" fill="#886c50"/>')
    d.append('<rect x="119" y="40" width="48" height="385" rx="8" fill="#c6a074" stroke="#967659" stroke-width="1.4"/>')
    d.append('<path d="M 127 51 V 414 M 135 51 V 414" stroke="#e3c7a2" stroke-width="1.1" opacity=".8"/><path d="M 122 48 V 415" stroke="#ad855d" stroke-width="3"/><path d="M 149 52 V 415" stroke="#b48b60" stroke-width="1"/>')
    d.append('<rect x="155" y="61" width="8" height="349" rx="3" fill="#414b46"/>')
    d.append('<path d="M 159 64 V 407" stroke="#c3c4b8" stroke-width="1.4"/>')
    d.append('<rect x="145" y="365" width="13" height="47" rx="3" fill="#343f3b"/>')
    # Stylized extension and base; no copied product photo or logos.
    d.append('<path d="M 116 425 H 174 Q 179 425 179 430 H 110 Q 110 425 116 425 Z" fill="#5c5549"/>')
    d.append('<rect x="157" y="382" width="24" height="27" rx="5" fill="#6c746c" stroke="#4d5b50" stroke-width="1.3"/>')
    d.append(circle(p1,7.4,'#b3b8ad','#505b53',1.3));d.append(circle(p2,7.8,'#d4d7cc','#505b53',1.3));d.append(circle(p2,2.4,'#6a746b'))
    # Cable silhouette behind the body: two visibly separate cords with matching exposed grips.
    d.append(line(p1,Gf,'#566860',1.8))
    d.append(line(p2,Gn,'#2d483e',2.4))
    # Far foot and leg first.
    d.append(shoe(Af,True));d.append(limb(Hf,Kf,Af,(17,10,6.7),'#61746c','#43544d'))
    d.append(circle(Hf,14,'#536960'))
    # Far arm behind torso, pulled backwards / down to the grips.
    d.append(limb(Sf,Ef,Wf,(8.8,6.4,4.8),'#c99680','#9c7461'))
    d.append(circle(Gf,6.4,'#c99680','#9c7461',1.0))
    # Near leg and pelvic contour, with planted foot.
    d.append(shoe(An))
    d.append(limb(Hn,Kn,An,(18,11,7),'#384f49','#273b37'))
    d.append(circle(Hn,15,'#354b43'))
    # Torso turns forward from the hips.
    d.append(f'<g transform="translate({f(hip[0])} {f(hip[1])}) rotate({f(math.degrees(tilt))})">')
    d.append(path('M -19 -4 Q -23 -20 -17 -38 Q -18 -54 -14 -66 Q -12 -78 0 -81 Q 12 -82 18 -68 Q 24 -56 18 -43 Q 13 -25 18 -9 Q 19 -2 9 2 Q -3 4 -19 -4 Z','#5e8a79','#365e54',1.5))
    d.append(path('M -16 -12 Q 1 -7 17 -12 L 18 -5 Q 8 2 -18 -4 Z','#315f53'))
    d.append(path('M -11 -53 Q -9 -28 -15 -19','none','#84a89a',1.2))
    d.append(path('M 7 -72 Q 14 -64 15 -56','none','#83a99a',1.2))
    d.append('</g>')
    d.append(woman_head(shoulder,tilt))
    # Near arm stays long; sleeve, hand and handle are visible.
    d.append(limb(Sn,En,Wn,(9,6.5,4.7),SKIN,'#9b725f'))
    d.append(f'<g transform="translate({f(Sn[0])} {f(Sn[1])}) rotate({f(-math.degrees(math.atan2(En[0]-Sn[0],En[1]-Sn[1])) )})">')
    d.append(path('M -10 1 Q -9 -11 0 -11 Q 11 -9 11 3 L 8 15 Q 0 18 -9 14 Z','#4b7f6d','#365e54',1.2))
    d.append('</g>')
    # Small grip barrel is attached to the cable and grasped with the hand.
    d.append(f'<g transform="translate({f(Gn[0])} {f(Gn[1])}) rotate(-28)">')
    d.append('<rect x="-7" y="-3" width="15" height="7" rx="3" fill="#a87d51" stroke="#5d4c38" stroke-width="1"/>')
    d.append('<path d="M -1 -6 Q 5 -8 7 -3 L 7 3 Q 5 6 1 6 L -3 3 Q -5 0 -1 -6 Z" fill="#dda98f" stroke="#9b725f" stroke-width="1"/>')
    d.append('</g>')
    # Thin leader to the lowest cable exit, kept clear of the athlete.
    d.append('<path d="M 170 393 L 95 372 L 33 372" fill="none" stroke="#668776" stroke-width="1.3" stroke-dasharray="3 3"/>')
    d.append('</svg>')
    return ''.join(d)

def raster(svg,phase,factor=1):
    doc=fitz.open(stream=svg.encode(),filetype='svg')
    p=doc[0]; pix=p.get_pixmap(matrix=fitz.Matrix(factor,factor),alpha=False)
    img=Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
    doc.close()
    if img.size!=(W,H):img=img.resize((W,H),Image.Resampling.LANCZOS)
    draw=ImageDraw.Draw(img)
    regular=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',12)
    bold=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
    draw.text((30,18),'NOHRD 6-1',font=bold,fill='#294a40')
    draw.text((510,18),phase,font=bold,fill='#294a40',anchor='ra')
    draw.text((30,351),'Zug unten',font=regular,fill='#355b50')
    return img
def smooth(t):return t*t*(3-2*t)
def state(t):
    if t<.7:return 0,'Ausgangsposition'
    if t<2.8:return smooth((t-.7)/2.1),'Kontrolliert absenken'
    if t<3.45:return 1,'Tiefe Position'
    if t<5.4:return 1-smooth((t-3.45)/1.95),'Gegen den Zug aufstehen'
    return 0,'Ausgangsposition'

if __name__=='__main__':
    for t,name in [(0,'standing'),(3.1,'squat')]:
        u,label=state(t);raster(draw_scene(u,label),label,2).save(OUT/f'{name}.png')
    frames=[]
    for i in range(75):
        u,label=state(i*.08)
        frame=raster(draw_scene(u,label),label,1.5)
        frames.append(frame)
    # Adaptive palette trained on a grid of representative frames, providing consistent colors.
    sampler=Image.new('RGB',(W*3,H*2), BG)
    for i,j in enumerate([0,13,28,40,52,66]):sampler.paste(frames[j],((i%3)*W,(i//3)*H))
    palette=sampler.quantize(colors=192,method=Image.Quantize.MEDIANCUT)
    indexed=[im.quantize(palette=palette,dither=Image.Dither.NONE) for im in frames]
    indexed[0].save(OUT/'Strong_for_Life_Kniebeuge_6-1_Prototyp.gif',save_all=True,append_images=indexed[1:],duration=80,loop=0,optimize=True,disposal=2)
    print('GIF erstellt.')
