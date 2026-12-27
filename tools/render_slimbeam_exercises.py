"""Original 2D motion studies for the five current Strong for Life exercises.
Figure is constructed from the same artwork and fixed-length limbs as render_squat.py.
The hinge is a cable RDL (not NOHRD 6-4 exactly). Images are schematic.
"""
from pathlib import Path
import math
import fitz
from PIL import Image,ImageDraw,ImageFont
from render_squat import (W,H,BG,SKIN,f,pt,add,sub,mul,unit,normal,line,path,circle,ellipse,angle_vec,knee_for,limb,shoe,woman_head,smooth)
OUT=Path(__file__).parent
MID=367
EX={
 'squat': {'title':'6-0 · tiefer Zug','facing':-1,'height':'low','labels':['Ausgangsposition','Kontrolliert absenken','Tiefe Position','Gegen den Zug aufstehen']},
 'hinge': {'title':'Cable RDL','facing':-1,'height':'low','labels':['Ausgangsposition','Hüfte nach hinten','Hüftbeuge','Hüfte wieder strecken']},
 'row': {'title':'NOHRD 2-0','facing':-1,'height':'mid','labels':['Arme nach vorne','Ellbogen zurückziehen','Griffe zu den Rippen','Kontrolliert zurück']},
 'chest': {'title':'NOHRD 1-0','facing':1,'height':'mid','labels':['Ausgangsposition','Nach vorne drücken','Arme fast gestreckt','Kontrolliert zurück']},
 'shoulder': {'title':'Schulterdrücken','facing':1,'height':'waist','labels':['Griffe auf Schulterhöhe','Nach oben drücken','Arme fast gestreckt','Kontrolliert absenken']},
}
def elbow_for(shoulder,wrist,upper=36,fore=34):
    delta=sub(wrist,shoulder);dist=math.hypot(*delta)
    if not abs(upper-fore)<dist<upper+fore:raise ValueError((shoulder,wrist,dist))
    a=(upper*upper-fore*fore+dist*dist)/(2*dist)
    hh=math.sqrt(max(0,upper*upper-a*a));u=unit(delta);v=(-u[1],u[0])
    return add(add(shoulder,mul(u,a)),mul(v,hh))

def calc(kind,t):
    # All geometry is constructed in a right-facing local view, then the
    # whole figure is mirrored for movements facing the tower.
    if kind=='squat':
        ankle=(371,414)
        hip=(367-52*t,273+65*t)
        tilt=math.radians(3+27*t)
        shoulder=add(hip,angle_vec(tilt,79))
        # Long arms ahead of the thighs, not pulling with the arms.
        a=math.radians(32+4*t)
        elbow=add(shoulder,(math.sin(a)*36,math.cos(a)*36))
        wrist=add(elbow,(math.sin(a-.025)*34,math.cos(a-.025)*34))
        ankles=(add(ankle,(-10,-3)),add(ankle,(4,0)))
    elif kind=='hinge':
        ankle=(371,414)
        x=367-29*t
        # Keep hip/ankle distance and hence knee bend constant, no squat.
        hip=(x,ankle[1]-math.sqrt(141.0**2-(x-ankle[0])**2))
        tilt=math.radians(3+63*t)
        shoulder=add(hip,angle_vec(tilt,79))
        a=math.radians(11-8*t)
        elbow=add(shoulder,(math.sin(a)*36,math.cos(a)*36))
        wrist=add(elbow,(math.sin(a-.025)*34,math.cos(a-.025)*34))
        ankles=(add(ankle,(-10,-3)),add(ankle,(4,0)))
    else:
        hip=(367,276)
        tilt=math.radians(3 if kind=='row' else 5)
        shoulder=add(hip,angle_vec(tilt,79))
        if kind=='row':
            start=(68,12);end=(12,28)
        elif kind=='chest':
            start=(22,20);end=(68,8)
        else:
            start=(15,5);end=(3,-68.5)
        # Interpolate grip path; elbow is solved by fixed upper/forearm lengths.
        off=(start[0]+(end[0]-start[0])*t,start[1]+(end[1]-start[1])*t)
        if kind=='shoulder':
            # Small forward arc keeps the visible handle clear of the face in profile.
            off=(off[0]+22*math.sin(math.pi*t),off[1])
        wrist=add(shoulder,off)
        elbow=elbow_for(shoulder,wrist)
        ankles=((332,411),(401,414))
    grip=add(wrist,mul(unit(sub(wrist,elbow)),6))
    return hip,tilt,shoulder,elbow,wrist,grip,ankles

def rig(kind,t):
    hip,tilt,shoulder,elbow,wrist,grip,ankles=calc(kind,t)
    far=(-11,-3);near=(4,0)
    Hf,Sf,Ef,Wf,Gf=[add(q,far) for q in (hip,shoulder,elbow,wrist,grip)]
    Hn,Sn,En,Wn,Gn=[add(q,near) for q in (hip,shoulder,elbow,wrist,grip)]
    Af,An=ankles
    Kf=knee_for(Hf,Af);Kn=knee_for(Hn,An)
    d=[]
    d.append(shoe(Af,True));d.append(limb(Hf,Kf,Af,(17,10,6.7),'#61746c','#43544d'));d.append(circle(Hf,14,'#536960'))
    d.append(limb(Sf,Ef,Wf,(8.8,6.4,4.8),'#c99680','#9c7461'))
    d.append(circle(Gf,6.4,'#c99680','#9c7461',1.0))
    d.append(shoe(An));d.append(limb(Hn,Kn,An,(18,11,7),'#384f49','#273b37'));d.append(circle(Hn,15,'#354b43'))
    d.append(f'<g transform="translate({f(hip[0])} {f(hip[1])}) rotate({f(math.degrees(tilt))})">')
    d.append(path('M -19 -4 Q -23 -20 -17 -38 Q -18 -54 -14 -66 Q -12 -78 0 -81 Q 12 -82 18 -68 Q 24 -56 18 -43 Q 13 -25 18 -9 Q 19 -2 9 2 Q -3 4 -19 -4 Z','#5e8a79','#365e54',1.5))
    d.append(path('M -16 -12 Q 1 -7 17 -12 L 18 -5 Q 8 2 -18 -4 Z','#315f53'))
    d.append(path('M -11 -53 Q -9 -28 -15 -19','none','#84a89a',1.2));d.append(path('M 7 -72 Q 14 -64 15 -56','none','#83a99a',1.2));d.append('</g>')
    # Head follows the spine during the hinge rather than looking straight up.
    head_angle=math.degrees(tilt)-6 if kind=='hinge' else 0
    d.append(f'<g transform="rotate({f(max(0,head_angle))} {pt(shoulder)})">')
    d.append(woman_head(shoulder,0));d.append('</g>')
    d.append(limb(Sn,En,Wn,(9,6.5,4.7),SKIN,'#9b725f'))
    sleeve_angle=math.degrees(math.atan2(-(En[0]-Sn[0]),(En[1]-Sn[1])))
    d.append(f'<g transform="translate({pt(Sn)}) rotate({f(sleeve_angle)})">')
    d.append(path('M -10 1 Q -9 -11 0 -11 Q 11 -9 11 3 L 8 15 Q 0 18 -9 14 Z','#4b7f6d','#365e54',1.2));d.append('</g>')
    # The handle sits in the closed hand, roughly perpendicular to the forearm.
    fore=sub(Gn,Wn);handangle=math.degrees(math.atan2(fore[1],fore[0]))-90
    d.append(f'<g transform="translate({pt(Gn)}) rotate({f(handangle)})">')
    d.append('<rect x="-7" y="-3" width="15" height="7" rx="3" fill="#a87d51" stroke="#5d4c38" stroke-width="1"/>')
    d.append('<path d="M -1 -6 Q 5 -8 7 -3 L 7 3 Q 5 6 1 6 L -3 3 Q -5 0 -1 -6 Z" fill="#dda98f" stroke="#9b725f" stroke-width="1"/>')
    d.append('</g>')
    mirror=EX[kind]['facing']==-1
    if mirror:
        return f'<g transform="translate({2*MID} 0) scale(-1 1)">{"".join(d)}</g>',(2*MID-Gf[0],Gf[1]),(2*MID-Gn[0],Gn[1])
    return ''.join(d),Gf,Gn

def draw_scene(kind,progress,phase):
    ex=EX[kind];low=ex['height']=='low';py={'low':394,'mid':204,'waist':256}[ex['height']]
    p1=(170,py);p2=(179,py+5)
    body,gfar,gnear=rig(kind,progress)
    d=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',f'<rect width="{W}" height="{H}" fill="{BG}"/>']
    d.append('<rect x="0" y="426" width="540" height="36" fill="#e7e8e0"/>')
    d.append('<path d="M 57 426 H 492" stroke="#a5afa3" stroke-width="1.25" fill="none"/>')
    d.append(ellipse((151,425),38,4,'#c7c9be'));d.append(ellipse((370,425),73 if kind!='hinge' else 50,4,'#c7c9be'))
    d.append('<rect x="113" y="47" width="34" height="379" rx="6" fill="#886c50"/>')
    d.append('<rect x="119" y="40" width="48" height="385" rx="8" fill="#c6a074" stroke="#967659" stroke-width="1.4"/>')
    d.append('<path d="M 127 51 V 414 M 135 51 V 414" stroke="#e3c7a2" stroke-width="1.1" opacity=".8"/><path d="M 122 48 V 415" stroke="#ad855d" stroke-width="3"/><path d="M 149 52 V 415" stroke="#b48b60" stroke-width="1"/>')
    d.append('<rect x="155" y="61" width="8" height="349" rx="3" fill="#414b46"/>')
    d.append('<path d="M 159 64 V 407" stroke="#c3c4b8" stroke-width="1.4"/>')
    d.append('<rect x="145" y="365" width="13" height="47" rx="3" fill="#343f3b"/>')
    d.append('<path d="M 116 425 H 174 Q 179 425 179 430 H 110 Q 110 425 116 425 Z" fill="#5c5549"/>')
    d.append(f'<rect x="157" y="{py-12}" width="24" height="27" rx="5" fill="#6c746c" stroke="#4d5b50" stroke-width="1.3"/>')
    d.append(circle(p1,7.4,'#b3b8ad','#505b53',1.3));d.append(circle(p2,7.8,'#d4d7cc','#505b53',1.3));d.append(circle(p2,2.4,'#6a746b'))
    d.append(line(p1,gfar,'#566860',1.8));d.append(line(p2,gnear,'#2d483e',2.4))
    d.append(body)
    d.append(f'<path d="M 170 {py-1} L 96 {py-23} L 25 {py-23}" fill="none" stroke="#668776" stroke-width="1.3" stroke-dasharray="3 3"/>')
    d.append('</svg>')
    doc=fitz.open(stream=''.join(d).encode(),filetype='svg')
    pix=doc[0].get_pixmap(matrix=fitz.Matrix(1.7,1.7),alpha=False)
    img=Image.frombytes('RGB',(pix.width,pix.height),pix.samples).resize((W,H),Image.Resampling.LANCZOS);doc.close()
    draw=ImageDraw.Draw(img)
    regular=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',12)
    bold=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',13)
    draw.text((30,18),ex['title'],font=bold,fill='#294a40')
    draw.text((510,18),phase,font=bold,fill='#294a40',anchor='ra')
    if low:draw.text((25,py-45),'Zug unten',font=regular,fill='#355b50')
    else:
        draw.text((25,py-60),'Zug auf',font=regular,fill='#355b50')
        draw.text((25,py-45),'Taillenhöhe' if ex['height']=='waist' else 'Brusthöhe',font=regular,fill='#355b50')
    return img

def state(kind,t):
    labels=EX[kind]['labels']
    if t<.7:return 0,labels[0]
    if t<2.8:return smooth((t-.7)/2.1),labels[1]
    if t<3.45:return 1,labels[2]
    if t<5.4:return 1-smooth((t-3.45)/1.95),labels[3]
    return 0,labels[0]

def check_motion():
    for kind in EX:
        for i in range(101):
            h,tilt,s,e,w,g,ankles=calc(kind,i/100)
            assert abs(math.dist(s,e)-36)<1e-6
            assert abs(math.dist(e,w)-34)<1e-6
            assert abs(math.dist(w,g)-6)<1e-6
            assert ankles==calc(kind,0)[-1]
            for offset,ankle in zip([(-11,-3),(4,0)],ankles):
                hip=add(h,offset)
                knee=knee_for(hip,ankle)
                assert abs(math.dist(hip,knee)-73)<1e-6 and abs(math.dist(knee,ankle)-72)<1e-6,(kind,i,hip,ankle)
        p2=(179,{'low':399,'mid':209,'waist':261}[EX[kind]['height']])
        _,a,b=rig(kind,0);_,c,d=rig(kind,1)
        if kind in ('hinge','squat'):assert math.dist(b,p2)>math.dist(d,p2),kind
        else:assert math.dist(d,p2)>math.dist(b,p2),kind
    print('Checks: fixed feet, fixed-length limbs, cable loads on the intended phase.')

if __name__=='__main__':
    check_motion()
    dirs=OUT/'frames';dirs.mkdir(exist_ok=True)
    import sys
    selected=sys.argv[1:] or list(EX)
    for kind in selected:
        folder=dirs/kind;folder.mkdir(exist_ok=True)
        for t,name in [(0,'standing'),(3.1,'end'),(1.7,'mid')]:
            u,label=state(kind,t);draw_scene(kind,u,label).save(OUT/f'{kind}_{name}.png')
        # 25fps MP4 targets iPhone/Safari and is substantially smaller than GIF
        for i in range(150):
            t=i/25;u,label=state(kind,t)
            draw_scene(kind,u,label).save(folder/f'{i:03}.png')
        print('Rendered',kind,flush=True)
