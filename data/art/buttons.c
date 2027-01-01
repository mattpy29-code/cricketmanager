// A small path tracer for the Manager mode picture: a manager and a player talking terms in a penthouse. Everything is modelled here.
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef struct{float x,y,z;}V;
#define S static inline
S V v(float x,float y,float z){return(V){x,y,z};}S V ad(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);}S V sb(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}S V ml(V a,float k){return v(a.x*k,a.y*k,a.z*k);}S V mu(V a,V b){return v(a.x*b.x,a.y*b.y,a.z*b.z);}S float dt(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}S float ln(V a){return sqrtf(dt(a,a));}S V nm(V a){return ml(a,1/sqrtf(dt(a,a)+1e-20f));}S V cr(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
S float mn(float a,float b){return a<b?a:b;}S float mx(float a,float b){return a>b?a:b;}S float cl(float x,float a,float b){return mn(mx(x,a),b);}S float mix(float a,float b,float k){return a+(b-a)*k;}S V mixv(V a,V b,float k){return ad(ml(a,1-k),ml(b,k));}S float ss(float a,float b,float x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);}S float fr(float x){return x-floorf(x);}
S float smin(float a,float b,float k){float h=mx(k-fabsf(a-b),0)/k;return mn(a,b)-h*h*k*.25f;}
S V ry(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x-s*p.z,p.y,s*p.x+c*p.z);} // takes world to local for something facing (sin a, cos a)
S V rx(V p,float a){float c=cosf(a),s=sinf(a);return v(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}S V rz(V p,float a){float c=cosf(a),s=sinf(a);return v(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
S float h3(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u*31u;n=(n^(n>>13))*1274126177u;return((n^(n>>16))&0xffffff)/16777216.f;}
static float ns(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float u=p.x-x,w=p.y-y,q=p.z-z;u=u*u*(3-2*u);w=w*w*(3-2*w);q=q*q*(3-2*q);
#define L(a,b,c) h3(x+a,y+b,z+c)
return mix(mix(mix(L(0,0,0),L(1,0,0),u),mix(L(0,1,0),L(1,1,0),u),w),mix(mix(L(0,0,1),L(1,0,1),u),mix(L(0,1,1),L(1,1,1),u),w),q);}
static float fb(V p){return .5f*ns(p)+.25f*ns(ml(p,2.03f))+.125f*ns(ml(p,4.1f))+.0625f*ns(ml(p,8.2f));}
S float cap(V p,V a,V b,float r1,float r2){V q=sb(p,a),d=sb(b,a);float h=cl(dt(q,d)/dt(d,d),0,1);return ln(sb(q,ml(d,h)))-mix(r1,r2,h);}
S float bx(V p,V b,float r){V q=v(fabsf(p.x)-b.x+r,fabsf(p.y)-b.y+r,fabsf(p.z)-b.z+r);return ln(v(mx(q.x,0),mx(q.y,0),mx(q.z,0)))+mn(mx(q.x,mx(q.y,q.z)),0)-r;}
S float cy(V p,float r,float h,float e){float a=sqrtf(p.x*p.x+p.z*p.z)-r+e,b=fabsf(p.y)-h+e;return mn(mx(a,b),0)+sqrtf(mx(a,0)*mx(a,0)+mx(b,0)*mx(b,0))-e;}
S float el(V p,V r){float a=ln(v(p.x/r.x,p.y/r.y,p.z/r.z)),b=ln(v(p.x/(r.x*r.x),p.y/(r.y*r.y),p.z/(r.z*r.z)));return a*(a-1)/(b+1e-9f);}
enum{SKIN=1,HAIR,SUIT,SHIRT,KIT,PANT,SHOE,LEATH,TOP,BRASS,PAPER,PEN,BALL,GLASS,FLOOR,RUG,FRAME,CEIL,WOOD,SLAT,EYE,SHADE,BULB,GRIP,LIP,GRASS,PAD,HAT,DARK,SCREEN,RED,BLUE,GREEN,GOLD,SILV,WHITE,FUR,FUR2,GLOW,GLOWB,GLOWR,CLOTH,PITCH,BOARD,CARD1,CARD2,CARD3,URN,BINM,STEEL,BATM};
typedef struct{float d;int m;int w;}H;static __thread int CW;
S void un(H*h,float d,int m){if(d<h->d){h->d=d;h->m=m;h->w=CW;}}
typedef struct{V pos;float yaw;V hip,mid,top,nk,hc;float hy,hp;V sh[2],el[2],ha[2],hY[2],hZ[2];float cu[2];V kn[2],an[2];int suit,hair,hat,pads,glv,beard,mg,shorts;V skin,hcol,c1,c2,trs;float sc;}P;
static P Q[7];static int NP=0,SC=0,ENV=0;
#define SW(a,b) ((a)==(b))
static void head(V p,const P*q_,H*h){int i=q_->hair==1;float b=ln(sb(p,v(0,-.01f,0)))-.19f;if(b>.06f){un(h,b,SKIN);return;}V s=v(fabsf(p.x),p.y,p.z);
float d=el(sb(p,v(0,.035f,-.012f)),v(.077f,.092f,.097f));d=smin(d,el(sb(p,v(0,-.045f,.030f)),v(.056f,.070f,.066f)),.055f);// skull and face
d=smin(d,el(sb(p,v(0,-.096f,.064f)),v(.027f,.021f,.023f)),.035f);// chin
d=smin(d,cap(s,v(.030f,-.088f,.052f),v(.053f,-.045f,-.005f),.015f,.018f),.035f);// jaw line
d=smin(d,cap(s,v(.006f,.030f,.084f),v(.044f,.026f,.068f),.010f,.009f),.022f);// brow
d=smin(d,el(sb(s,v(.041f,-.022f,.062f)),v(.021f,.016f,.018f)),.028f);// cheek bones
float ey=ln(sb(s,v(.031f,.008f,.091f)))-.0165f;d=-smin(-d,ey,.018f);// sockets
d=smin(d,cap(p,v(0,.018f,.087f),v(0,-.020f,.107f),.0075f,.0105f),.014f);d=smin(d,ln(sb(s,v(.0115f,-.024f,.094f)))-.0085f,.010f);// nose
d=smin(d,el(sb(s,v(.080f,-.004f,-.010f)),v(.009f,.031f,.019f)),.010f);d=-smin(-d,ln(v(s.x-.0925f,(s.y+.002f)*.6f,s.z+.006f))-.0085f,.006f);// ears
float cu=-.0605f+6.f*s.x*s.x+(s.x<.008f?-.0010f*(1-s.x/.008f):0);float mo=mx(mx(fabsf(p.y-cu)-.0009f,s.x-.0245f),.05f-p.z);d=mx(d,-mx(mo,-(d+.0035f)));
d=smin(d,cap(p,v(0,-.05f,-.028f),v(0,-.20f,-.045f),.048f,.058f),.03f);// neck
float up=.0042f*sqrtf(mx(0,1-s.x*s.x/.00060f))*(1-.18f*ss(.006f,0,s.x)),lo=.0062f*sqrtf(mx(0,1-s.x*s.x/.00048f));float lr=mx(mx(p.y-cu-up,cu-lo-p.y),mx(s.x-.0235f,.05f-p.z));float ld=mx(d-.0014f,lr);un(h,d,SKIN);un(h,ld,LIP);float by=.0285f+.10f*(s.x-.015f)-3.2f*(s.x-.015f)*(s.x-.015f);float br=mx(mx(fabsf(p.y-by)-.0026f+.045f*mx(0,s.x-.034f),mx(.014f-s.x,s.x-.052f)),.03f-p.z);un(h,mx(d-.0022f-.001f*ns(ml(p,500)),br),HAIR);
un(h,ln(sb(s,v(.031f,.0085f,.0745f)))-.0132f,EYE);
float lid=mx(ln(sb(s,v(.031f,.0085f,.0745f)))-.0146f,-(s.y-.0140f));un(h,lid,SKIN);
if(q_->hair==2)return;V q=sb(p,v(0,.038f,-.014f));float n=i?.0035f*(ns(ml(p,150))-.5f)*2:.0011f*sinf(p.x*520+p.z*60+7*ns(ml(p,26)))+.0016f*(ns(v(p.x*260,p.y*60,p.z*40))-.5f);float sh=el(q,i?v(.084f,.101f,.104f):v(.084f,.105f,.106f))+n;
if(!i&&q_->hair!=3)sh=smin(sh,cap(p,v(-.04f,.118f,.045f),v(.05f,.128f,.025f),.020f,.016f)+n,.04f);if(q_->hat)sh=el(q,v(.082f,.097f,.101f))+n;
float line=.062f-(p.z>.02f?0:.062f*ss(.02f,-.02f,p.z))-.085f*ss(-.03f,-.085f,p.z)+ (s.x>.05f&&p.z>.0f?-.030f*ss(.05f,.07f,s.x):0);if(q_->hair==3)line-=.10f*ss(.03f,-.05f,p.z);
float hd=mx(sh,(line-p.y)*.7f);hd=mx(hd,-(ln(v(s.x-.084f,(p.y+.002f)*.8f,p.z+.008f))-.026f));if(q_->hair==3)hd=smin(hd,cap(p,v(0,.02f,-.085f),v(0,-.17f,-.115f),.045f,.022f)+n*2,.04f);if(q_->hair==3){V z=v(s.x,p.y,p.z);hd=smin(hd,cap(z,v(.076f,.045f,-.005f),v(.082f,-.135f,-.020f),.020f,.016f)+n*2,.03f);hd=smin(hd,cap(p,v(-.035f,.118f,.045f),v(.055f,.085f,.062f),.014f,.010f)+n,.03f);}un(h,hd*.8f,HAIR);}
// an open hand pointing along +y from the wrist at 0, palm to +z
static float hand(V p,float curl,float sp){if(ln(p)>.30f)return ln(p)-.24f;float d=bx(sb(p,v(0,.045f,0)),v(.038f,.045f,.0135f),.012f);for(int f=0;f<4;f++){float x=-.029f+f*.0193f,l=(float[]){.060f,.072f,.068f,.052f}[f],a=curl*(.8f+.12f*f),sx=(f-1.5f)*sp;V A=v(x,.086f,0),B=ad(A,v(sx*l*.5f,cosf(a)*l*.55f,sinf(a)*l*.55f)),C=ad(B,v(sx*l*.4f,cosf(a*2.1f)*l*.5f,sinf(a*2.1f)*l*.5f));d=smin(d,mn(cap(p,A,B,.0092f,.0085f),cap(p,B,C,.0085f,.0070f)),.006f);}
V A=v(-.030f,.022f,.006f),B=v(-.058f,.055f,.022f),C=v(-.060f,.086f,.030f+curl*.012f);d=smin(d,cap(p,A,B,.0135f,.0105f),.014f);d=smin(d,cap(p,B,C,.0105f,.008f),.004f);return d;}
// put a hand at w, pointing along y, palm facing z
S V fr3(V p,V w,V y,V z){y=nm(y);V x=nm(cr(y,z));z=cr(x,y);p=sb(p,w);return v(dt(p,x),dt(p,y),dt(p,z));}

static V loc(V p,const P*q){return ml(ry(sb(p,q->pos),q->yaw),1/q->sc);}
static V hloc(V p,const P*q){V r=ry(sb(p,q->hc),q->hy);return rx(r,q->hp);}
static void hats(V p,int k,H*h){if(k==1){float d=el(sb(p,v(0,.045f,-.010f)),v(.092f,.100f,.110f));d=mx(d,.040f-p.y);d=mx(d,-(el(sb(p,v(0,.045f,-.010f)),v(.086f,.094f,.104f))));un(h,d*.9f,HAT);V q=sb(p,v(0,.046f,.095f));un(h,mx(mx(fabsf(q.y+q.x*q.x*2.2f+q.z*.18f)-.0035f,ln(v(q.x*.95f,0,q.z))-.082f),-(q.z+.02f)),HAT);}
if(k==2){V q=sb(p,v(0,.030f,-.012f));float o=el(q,v(.115f,.122f,.130f));float d=mx(o,-(o+.012f));d=mx(d,-mx(-(q.z-.02f),q.y-.018f));d=mx(d,-(q.y+.085f));un(h,d*.9f,HAT);V r=sb(p,v(0,.055f,.112f));un(h,mx(mx(fabsf(r.y+r.x*r.x*1.5f+r.z*.25f)-.005f,ln(v(r.x*.85f,0,r.z))-.075f),-(r.z+.02f)),HAT);for(int i=0;i<4;i++){float y=.006f-i*.030f;float c=fabsf(sqrtf(p.x*p.x*1.1f+(p.z+.0f)*(p.z+.0f))-.128f);un(h,mx(sqrtf(c*c+(p.y-y)*(p.y-y))-.0036f,.03f-p.z),STEEL);}}
if(k==3){float r=sqrtf(p.x*p.x+(p.z+.01f)*(p.z+.01f));un(h,mx(fabsf(p.y-.052f+r*r*.9f-.01f)-.005f,r-.185f)*.8f,HAT);float d=el(sb(p,v(0,.060f,-.010f)),v(.095f,.088f,.108f));un(h,mx(d,.05f-p.y),HAT);}
if(k==4){V s=v(fabsf(p.x),p.y,p.z);float a=sqrtf(p.x*p.x+(p.y-.025f)*(p.y-.025f));un(h,mx(mx(fabsf(a-.118f)-.006f,fabsf(p.z+.01f)-.014f),.02f-p.y),DARK);un(h,cy(v(s.y+.004f,s.x-.094f,s.z+.008f),.040f,.019f,.010f),DARK);un(h,cap(p,v(.096f,-.02f,.0f),v(.062f,-.075f,.095f),.004f,.004f),DARK);un(h,el(sb(p,v(.048f,-.072f,.108f)),v(.020f,.014f,.014f)),DARK);}}
static void person(V p0,int i,H*h){const P*a=Q+i;CW=i;V p=loc(p0,a);float b=(bx(sb(p,v(0,1.05f,.08f)),v(.80f,1.22f,.78f),.05f))*a->sc;if(b>.10f){un(h,b,SUIT);return;}H l={h->d/a->sc,h->m,h->w};H*g=&l;
V hp_=hloc(p,a);head(hp_,a,g);if(a->hat)hats(hp_,a->hat,g);
float fold=(a->hip.y>.7f?.35f+.65f*ss(a->hip.y-.02f,a->hip.y+.16f,p.y):1)*.0055f*(fb(v(p.x*9+p.y*5,p.y*13-p.z*6,p.z*9))-.47f)*2+.0028f*sinf((p.y*1.0f+.55f*fabsf(p.x)+.25f*fb(ml(p,7)))*85)*ss(a->top.y+.02f,a->mid.y,p.y);
float hem=9;if(a->hip.y>.7f){V e_=v(p.x*.66f,p.y,p.z);hem=cap(e_,v(0,a->hip.y+.04f,a->hip.z),v(0,a->hip.y-.10f,a->hip.z*.5f),.114f,.121f);hem=mx(hem,a->hip.y-(a->suit?.11f:.055f)-p.y);}V e=v(p.x*.66f,p.y,p.z),H_=v(a->hip.x*.66f,a->hip.y,a->hip.z),M_=v(a->mid.x*.66f,a->mid.y,a->mid.z),T_=v(a->top.x*.66f,a->top.y,a->top.z);float t=mn(cap(e,H_,M_,.108f,.102f),cap(e,M_,T_,.102f,.110f));t=smin(t,cap(p,a->sh[0],a->sh[1],.062f,.062f),.11f);t=smin(t,cap(p,a->top,a->nk,.075f,.056f),.08f);V up=nm(sb(a->nk,a->top));V cn=ad(a->nk,ml(up,.012f));
if(!a->suit){V r=sb(p,cn);float y=dt(r,up);V f=sb(r,ml(up,y));float co=mx(fabsf(ln(f)-.064f)-.006f,fabsf(y)-.020f);t=smin(t,co,.014f);}
for(int k=0;k<2;k++){float u=smin(cap(p,a->sh[k],a->el[k],.059f,.046f),cap(p,a->el[k],mixv(a->el[k],a->ha[k],a->shorts?.05f:.93f),.046f,a->shorts?.045f:.034f),.018f);t=smin(t,u,.030f);if(a->shorts)un(g,cap(p,a->el[k],mixv(a->el[k],a->ha[k],.97f),.039f,.027f),SKIN);}
t=smin(t,hem,.03f);float body=t+fold;V tl=sb(p,a->top);float bh=ln(sb(a->nk,a->hip));if(a->suit){V ax=nm(sb(a->top,a->mid));V fz=nm(cr(v(1,0,0),ax));V r=sb(p,a->mid);float hy=dt(r,ax),hz=dt(r,fz);float vy=hy-.03f,vw=.072f*vy/.30f,x=fabsf(p.x);if(hz>0&&vy>0&&hy<.36f){float lw=vw+.040f*ss(0,.12f,vy);if(x>vw-.004f&&x<lw)body-=.0045f;else if(x<=vw-.004f)body+=.006f;if(x<.022f-.006f*vy)body-=.0075f;}V q=sb(p,cn);float y=dt(q,up);V f=sb(q,ml(up,y));float co=mx(fabsf(ln(f)-.063f)-.005f,fabsf(y-.008f)-.024f);un(g,co*.8f,SHIRT);}
un(g,body*.82f,a->suit?SUIT:KIT);
for(int k=0;k<2;k++){V w=a->ha[k],d=nm(sb(w,a->el[k]));if(a->suit)un(g,cap(p,sb(w,ml(d,.030f)),sb(w,ml(d,.008f)),.031f,.0305f),SHIRT);V q=fr3(p,w,a->hY[k],a->hZ[k]);if(k)q.x=-q.x;float u=hand(a->glv?ml(q,.80f):q,a->cu[k],.10f)*(a->glv?1.25f:1);un(g,u,a->glv?PAD:SKIN);if(a->glv)un(g,cap(p,sb(w,ml(d,.05f)),ad(w,ml(d,.02f)),.043f,.048f),PAD);}
float lf=.006f*(fb(v(p.x*11,p.y*9+p.z*14,p.z*7))-.47f)*2;float L=9;for(int k=0;k<2;k++){float s=k?1:-1;V hj=ad(a->hip,v(s*.085f,-.02f,.01f));L=mn(L,smin(cap(p,hj,a->kn[k],.090f,.064f),cap(p,a->kn[k],a->an[k],.064f,.050f),.03f));V an=a->an[k];V f=nm(v(s*.22f,0,1));V q=sb(p,an);V lo_=v(dt(q,v(f.z,0,-f.x)),q.y,dt(q,f));float sh=smin(el(sb(lo_,v(0,-.070f,.075f)),v(.047f,.043f,.135f)),el(sb(lo_,v(0,-.045f,-.005f)),v(.043f,.060f,.055f)),.04f);sh=mx(sh,-(lo_.y+.112f));un(g,sh*.9f,SHOE);if(a->pads){V A=a->an[k],K=a->kn[k],y=nm(sb(K,A));V z=nm(v(s*.15f,0,1));V u=fr3(p,ad(A,ml(y,.20f)),y,z);float d=bx(sb(u,v(0,.055f,.055f)),v(.088f,.285f,.040f),.035f);d+=.006f*ss(.008f,.0f,fabsf(fr(u.x/.042f+.5f)-.5f)*.042f);un(g,d*.9f,PAD);}}
if(a->hip.y>.7f)L+=.022f*ss(a->hip.y-.13f,a->hip.y-.07f,p.y);un(g,(L+lf)*.85f,PANT);if(l.d*a->sc<h->d){h->d=l.d*a->sc;h->m=l.m;h->w=l.w;}CW=i;}
// props, each round its own middle
static void batp(V p,V a,V dir,V face,H*h){V q=fr3(p,a,dir,face);if(ln(sb(q,v(0,.45f,0)))>.66f){un(h,ln(sb(q,v(0,.45f,0)))-.56f,BATM);return;}float th=.016f+.022f*(1-ss(0,.055f,fabsf(q.x)));float d=bx(sb(q,v(0,.29f,-.006f)),v(.054f,.285f,th),.010f);d=smin(d,cap(q,v(0,.55f,0),v(0,.62f,0),.030f,.017f),.05f);un(h,d*.8f,BATM);un(h,cap(q,v(0,.61f,0),v(0,.87f,0),.0165f,.0175f)-.001f*sinf(q.y*500),GRIP);}
static void cup(V p,float s,int m,H*h){p=ml(p,1/s);float b=ln(sb(p,v(0,.05f,0)))-1.75f;if(b>.1f){un(h,b*s,m);return;}float r=sqrtf(p.x*p.x+p.z*p.z),y=p.y;float pr=.62f+.30f*powf(cl((y-.1f)/1.3f,0,1),.7f)-.62f*powf(cl((.45f-y)/.55f,0,1),2);float d=mx(fabsf(r-pr)-.03f,fabsf(y-.72f)-.72f);float q=r-.94f,w=y-1.44f;d=mn(d*.6f,sqrtf(q*q+w*w)-.045f);d=smin(d,sqrtf(r*r+(y+.05f)*(y+.05f))-.13f,.1f);d=mn(d,cy(sb(p,v(0,-.45f,0)),.075f+.05f*cosf(y*7),.45f,.02f)*.8f);d=mn(d,sqrtf(r*r+(y+.42f)*(y+.42f)*2.56f)-.15f);float ft=.16f+.42f*powf(cl((-.68f-y)/.3f,0,1),1.6f);d=mn(d,mx(r-ft,fabsf(y+.83f)-.16f)*.6f);V hq=v(fabsf(p.x)-.98f,(y-.92f)*.78f,p.z);float to=sqrtf(hq.x*hq.x+hq.y*hq.y)-.36f;d=mn(d,mx(sqrtf(to*to+hq.z*hq.z)-.05f,-hq.x-.22f));un(h,d*.8f*s,m);un(h,cy(sb(p,v(0,-1.22f,0)),.62f,.22f,.03f)*s,DARK);}
static void urn(V p,float s,H*h){p=ml(p,1/s);float y=p.y,r=sqrtf(p.x*p.x+p.z*p.z);float b=ln(p)-1.7f;if(b>.1f){un(h,b*s,URN);return;}float pr=.16f+.40f*expf(-powf((y-.35f)/.42f,2))-.02f;float d=mx(r-pr,fabsf(y-.15f)-.85f)*.7f;d=mn(d,cy(sb(p,v(0,-.75f,0)),.42f,.07f,.03f));d=mn(d,cy(sb(p,v(0,-.9f,0)),.5f,.06f,.03f));d=mn(d,cy(sb(p,v(0,.98f,0)),.24f,.05f,.03f));d=smin(d,ln(sb(p,v(0,1.12f,0)))-.13f,.08f);d=mn(d,ln(sb(p,v(0,1.3f,0)))-.06f);V q=v(fabsf(p.x)-.46f,(y-.72f)*.9f,p.z);float to=sqrtf(q.x*q.x+q.y*q.y)-.22f;d=mn(d,mx(sqrtf(to*to+q.z*q.z)-.035f,-q.x-.13f));un(h,d*s*.9f,URN);un(h,cy(sb(p,v(0,-1.16f,0)),.72f,.2f,.03f)*s,DARK);}
static void stump(V p,V a,V dir,H*h){V q=fr3(p,a,dir,v(.1f,.2f,1));float d=cy(sb(q,v(0,.355f,0)),.0195f,.355f,.006f);un(h,d+.002f*ss(.004f,0,fabsf(fabsf(q.y-.60f)-.03f)),BATM);}
static void bail(V p,V a,V dir,H*h){V q=fr3(p,a,dir,v(.1f,.2f,1));un(h,smin(cap(q,v(0,-.055f,0),v(0,.055f,0),.006f,.006f),cap(q,v(0,-.024f,0),v(0,.024f,0),.010f,.010f),.01f),BATM);}
static V BL[6],BR[6];static int NB=0;static void balls(V p,H*h){for(int i=0;i<NB;i++){CW=i;V q=sb(p,BL[i]);float r=BR[i].x;float d=ln(q)-r;if(d<.02f){V u=ry(rz(q,BR[i].y),BR[i].z);float s=fabsf(u.x)/r;d-=.018f*r*ss(.20f,.17f,s);}un(h,d,BALL);}CW=0;}
static void table(V p,float y,float r,H*h){un(h,cy(sb(p,v(0,y-.016f,0)),r,.016f,.008f),TOP);float a=sqrtf(p.x*p.x+p.z*p.z)-r;un(h,sqrtf(a*a+(p.y-y+.016f)*(p.y-y+.016f))-.014f,BRASS);un(h,cy(sb(p,v(0,y*.5f,0)),.06f+.12f*ss(.2f,0,p.y),y*.5f-.02f,.01f)*.8f,BRASS);}
static void phone(V p,V a,V up,V n,H*h){V q=fr3(p,a,up,n);un(h,bx(q,v(.038f,.078f,.0045f),.004f),DARK);un(h,bx(sb(q,v(0,0,.003f)),v(.034f,.073f,.0025f),.002f),SCREEN);}
static void box_(V p,V a,V s,float yaw,float r,int m,H*h){un(h,bx(ry(sb(p,a),yaw),s,r),m);}
static void chair(V p,H*h){float b=bx(sb(p,v(0,.48f,-.05f)),v(.56f,.52f,.56f),.05f);if(b>.12f){un(h,b,LEATH);return;}float d=bx(sb(p,v(0,.365f,.02f)),v(.325f,.095f,.385f),.055f);d=smin(d,bx(sb(p,v(0,.21f,-.05f)),v(.43f,.085f,.42f),.03f),.015f);V q=rx(sb(p,v(0,.67f,-.37f)),.16f);d=smin(d,bx(q,v(.40f,.33f,.085f),.075f),.02f);V s=v(fabsf(p.x),p.y,p.z);d=smin(d,bx(sb(s,v(.425f,.38f,-.04f)),v(.072f,.235f,.415f),.06f),.02f);un(h,d-.0009f*ns(ml(p,120)),LEATH);}
S V at(V p,float x,float y,float z){return sb(p,v(x,y,z));}
#include "cases.c"
static H map(V p){H h={1e9f,0,0};CW=0;un(&h,p.y,ENV==1?GRASS:ENV==3?FLOOR:FLOOR);if(ENV!=1&&ENV!=3)un(&h,2.95f-p.y,CEIL);
if(ENV==0){if(p.z<-1.9f){float X=p.x-1.55f*floorf(p.x/1.55f+.5f);un(&h,bx(v(X,p.y-1.5f,p.z+2.75f),v(.026f,1.6f,.05f),.006f),FRAME);un(&h,bx(v(0,p.y-.04f,p.z+2.75f),v(9,.05f,.07f),.006f),FRAME);}else un(&h,p.z+2.6f,FRAME);}
if(ENV==2){float X=p.z+2.4f;un(&h,X,SLAT);float g=p.x-.13f*floorf(p.x/.13f+.5f);if(X<.2f)un(&h,bx(v(X,p.y-1.5f,g),v(.035f,1.6f,.045f),.006f),SLAT);else un(&h,X-.1f,SLAT);}
if(ENV!=1)un(&h,bx(at(p,0,.006f,.2f),v(1.95f,.010f,1.25f),.006f),RUG);
props(p,&h);for(int i=0;i<NP;i++)person(p,i,&h);return h;}
// the city at dusk, by direction
static V sky(V d){float y=d.y;V c=mixv(v(.95f,.42f,.20f),v(.36f,.24f,.42f),ss(-.02f,.13f,y));c=mixv(c,v(.045f,.075f,.21f),ss(.06f,.50f,y));c=ml(c,.62f);if(y<.0f)c=mixv(c,v(.05f,.045f,.08f),ss(0,-.10f,y));float a=atan2f(d.x,-d.z);
for(int k=4;k>=0;k--){float D=(float[]){1,1.5f,2.2f,3.2f,4.6f}[k];float w=.115f/D*1.35f,u=a/w+k*7.3f;int i=floorf(u);float f=u-i,hh=h3(i,k,5),top=(-.13f+.27f*hh*hh+.07f*h3(i,k,9))/powf(D,.62f)+.012f*k;if(f<.05f||f>.95f)continue;if(h3(i,k,11)>.6f&&f>.28f&&f<.72f)top+=.035f/D;if(y<top){V b=mixv(v(.018f,.020f,.040f),v(.26f,.16f,.22f),k*.17f);float gx=(f-.05f)*w/(.0065f/powf(D,.5f)),gy=(y+1)/(.0085f/powf(D,.5f));int X=floorf(gx)+i*40,Y=floorf(gy);float q=h3(X,Y,k+20),r=h3(X/3,Y,k+40);float o=(fr(gx)>.2f&&fr(gx)<.85f&&fr(gy)>.25f&&fr(gy)<.8f);if(o&&(q<.07f||r<.055f)){V l=h3(X,Y,k+60)<.72f?v(1,.66f,.30f):v(.62f,.80f,1);b=ad(b,ml(l,(.40f+1.5f*h3(X,Y,77)*h3(X,Y,77))*(1-.12f*k)));}c=b;if(k<2&&y>top-.004f)c=ad(c,v(.5f,.08f,.06f));}}
if(y<-.17f){float g=ns(v(a*60,1/(-y)*14,0));if(g>.72f)c=ad(c,ml(v(1,.55f,.2f),1.6f));}return c;}

// a full house under lights
static V crowd(V d){float y=d.y,a=atan2f(d.x,-d.z);V c=mixv(v(.030f,.045f,.12f),v(.010f,.014f,.05f),ss(.25f,.8f,y));
if(y<.34f&&y>-.03f){float tier=y<.10f?0:y<.145f?-1:y<.27f?1:-1;c=v(.016f,.020f,.045f);if(tier>=0){float U=a*150,W=y*150;int X=floorf(U),Y=floorf(W);float q=h3(X,Y,3),r=h3(X,Y,8);if(q<.72f){V k=r<.34f?v(.05f,.34f,.14f):r<.55f?v(.50f,.50f,.52f):r<.70f?v(.45f,.07f,.07f):r<.85f?v(.08f,.14f,.45f):v(.48f,.36f,.07f);c=ml(k,(.10f+.34f*h3(X,Y,31))*(1.25f-1.6f*y));}if(h3(X,Y,55)<.0018f)c=v(3,3,3.4f);}else c=(y>.112f&&y<.134f)?ml(fr(a*3.2f)<.5f?v(.05f,.55f,.24f):v(.75f,.50f,.05f),.42f):v(.05f,.055f,.075f);}
if(y<.018f&&y>-.03f){float u=a*2.4f;int k=((int)floorf(u)%4+4)%4;c=ml(k==0?v(.9f,.55f,.04f):k==1?v(.05f,.5f,.22f):k==2?v(.8f,.06f,.08f):v(.07f,.16f,.7f),.20f);}
for(int i=-2;i<3;i++){float A=i*.62f+.18f;float x=(a-A)*13,Y=(y-.47f)*16;if(fabsf(x)<1.25f&&fabsf(Y)<.8f){float u=fr(x*2.4f),w=fr(Y*2.4f);if((u-.5f)*(u-.5f)+(w-.5f)*(w-.5f)<.14f)return v(26,25,23);c=v(.05f,.05f,.06f);}float g=expf(-(x*x+Y*Y)*.28f);c=ad(c,ml(v(.55f,.60f,.75f),g*.55f));if(fabsf(x)<.10f&&y>.30f&&y<.47f)c=v(.03f,.03f,.04f);}return c;}
typedef struct{V p;float r;V e;}LT;
static const LT L0[]={{{-.5f,2.6f,2.8f},.45f,{12.f,10.2f,8.6f}},{{2.05f,2.2f,-1.75f},.22f,{9,5.6f,2.8f}},{{-3.2f,1.9f,-1.5f},.45f,{2.4f,3.6f,7.2f}},{{2.6f,2.3f,-.9f},.28f,{9.f,6.6f,4.6f}}},
L1[]={{{-4.5f,5.5f,5.5f},.9f,{21,19.5f,17}},{{5.5f,5,2.5f},.8f,{6,6.4f,7}},{{-5,6,-6},.8f,{20,24,32}},{{4.5f,6,-6.5f},.8f,{20,22,27}}},
L2[]={{{-1.2f,2.7f,2.4f},.40f,{24,20,16}},{{2.2f,2.5f,1.2f},.35f,{20,15.5f,11}},{{-2.6f,2.2f,-1.4f},.30f,{7,9,16}},{{.9f,2.75f,-1.6f},.25f,{16,10.5f,5}}};
#define LS (ENV==1?L1:ENV==2?L2:L0)
#define NL 4
typedef struct{V al;float ro,f0,me;V em;float ss;}MT;
static MT mat(H hh,V p,V n){int m=hh.m;MT t={v(.5f,.5f,.5f),.6f,.04f,0,v(0,0,0),0};const P*a=Q+(NP?hh.w%NP:0);V l=NP?loc(p,a):p;
switch(m){case SKIN:{V q=hloc(l,a);V c=ml(a->skin,.90f+.2f*fb(ml(p,45)));if(ln(q)<.16f){float s=fabsf(q.x);c=mixv(c,mu(c,v(1.10f,.78f,.74f)),.55f*ss(.035f,0,ln(sb(v(s,q.y,q.z),v(.045f,-.028f,.070f)))));if(a->beard){float be=ss(-.030f,-.055f,q.y)*ss(-.03f,0,q.z)*(q.y>-.125f);float mu_=ss(.006f,.002f,fabsf(q.y+.046f))*ss(.028f,.020f,s)*(q.z>.06f);be=mx(be*(1-.75f*ss(.024f,.016f,s)*ss(-.076f,-.070f,q.y)),mu_);c=mixv(c,ml(a->hcol,1.3f),be*(.62f+.25f*ns(ml(p,700))));}}t.al=c;t.ro=.48f;t.f0=.03f;t.ss=.3f;break;}
case LIP:{V q=hloc(l,a);float cu=-.0605f+6.f*q.x*q.x;t.al=mixv(mu(a->skin,v(.92f,.78f,.82f)),v(.13f,.045f,.04f),ss(.0016f,.0006f,fabsf(q.y-cu)));t.ro=.4f;break;}
case HAIR:t.al=ml(a->hcol,.8f+.5f*ns(ml(p,220)));t.ro=.45f;break;
case EYE:{V q=hloc(l,a);V e2=sb(q,v(q.x>0?.031f:-.031f,.0085f,.0745f));float r=sqrtf(e2.x*e2.x+e2.y*e2.y);t.al=r<.0035f?v(.01f,.01f,.01f):r<.0068f?v(.12f,.08f,.05f):v(.74f,.70f,.67f);t.ro=.08f;break;}
case SUIT:{V c=ml(a->c1,.9f+.3f*ns(ml(p,600)));V ax=nm(sb(a->top,a->mid)),fz=nm(cr(v(1,0,0),ax)),r=sb(l,a->mid);float hy=dt(r,ax),hz=dt(r,fz),vy=hy-.03f,vw=.072f*vy/.30f,x=fabsf(l.x);if(hz>0&&vy>0&&hy<.37f){if(x<.022f-.006f*vy)c=fr((l.y+l.x*.8f)*26)<.22f?v(.72f,.52f,.20f):a->c2;else if(x<vw-.004f)c=v(.80f,.82f,.86f);else if(x<vw+.040f*ss(0,.12f,vy))c=ml(c,.72f);}t.al=c;t.ro=.78f;t.f0=.035f;break;}
case SHIRT:t.al=v(.82f,.84f,.88f);t.ro=.7f;break;
case KIT:{V c=a->c1;V ax=nm(sb(a->top,a->hip)),r=sb(l,a->hip);float y=dt(r,ax)+.28f*fabsf(l.x),T=ln(sb(a->top,a->hip));if(y>T*.84f&&y<T*.84f+.045f)c=v(.86f,.86f,.84f);else if(y>=T*.84f+.045f&&y<T*.84f+.058f)c=a->c2;V up=nm(sb(a->nk,a->top));if(dt(sb(l,a->nk),up)>-.002f&&ln(sb(l,a->nk))<.10f)c=a->c2;t.al=ml(c,.9f+.2f*ns(ml(p,500)));t.ro=.6f;break;}
case PANT:t.al=a->trs;t.ro=.65f;break;case SHOE:t.al=a->suit?v(.05f,.022f,.012f):v(.76f,.76f,.76f);t.ro=a->suit?.16f:.5f;break;case HAT:t.al=a->hat==3?v(.72f,.66f,.52f):a->c1;t.ro=a->hat==2?.22f:.7f;break;
case PAD:t.al=v(.80f,.79f,.75f);t.ro=.6f;break;
case LEATH:t.al=ml(v(.44f,.215f,.095f),.72f+.55f*fb(ml(p,16)));t.ro=.36f;break;
case TOP:{float q=fb(ad(ml(p,5),ml(v(1,1,1),2*fb(ml(p,3)))));float ve=ss(.035f,0,fabsf(q-.47f));t.al=mixv(v(.018f,.019f,.022f),v(.55f,.52f,.47f),ve*.55f);t.ro=.07f;break;}
case BRASS:t.al=v(.92f,.66f,.30f);t.ro=.22f;t.me=1;break;case GOLD:t.al=v(1,.70f,.25f);t.ro=.12f;t.me=1;break;case SILV:t.al=v(.86f,.88f,.92f);t.ro=.12f;t.me=1;break;case STEEL:t.al=v(.55f,.57f,.60f);t.ro=.25f;t.me=1;break;
case PAPER:{V k=v(.86f,.85f,.82f);V c=v(p.x*30,p.y*60+p.z*60,0);if(fr(c.y)<.32f&&h3(floorf(c.x*.4f),floorf(c.y),2)<.8f)k=v(.24f,.24f,.28f);t.al=k;t.ro=.8f;break;}
case PEN:t.al=v(.02f,.03f,.10f);t.ro=.12f;break;
case BALL:{int i=hh.w;V u=ry(rz(sb(p,BL[i]),BR[i].y),BR[i].z);float s=fabsf(u.x)/BR[i].x;t.al=v(.46f,.014f,.018f);if(s<.165f){float rw=fabsf(fr(s*18.2f)-.5f);if(s>.028f&&rw<.30f&&sinf(atan2f(u.z,u.y)*62)>-.35f)t.al=v(.82f,.76f,.62f);else t.al=ml(t.al,.6f);}t.ro=.2f;break;}
case GLASS:t.al=v(.9f,.95f,1);t.ro=.03f;break;
case FLOOR:{float q=fb(ad(ml(p,1.7f),ml(v(1,1,1),2.4f*fb(ml(p,1.1f)))));float ve=ss(.022f,0,fabsf(q-.46f));V c=mixv(v(.070f,.066f,.070f),v(.42f,.38f,.33f),ve*.5f);if(ENV==2)c=ml(v(.22f,.115f,.055f),.6f+.7f*fb(v(p.x*3,0,p.z*26)));t.al=c;t.ro=ENV==2?.28f:.10f;t.f0=.05f;break;}
case RUG:{float ed=mx(fabsf(p.x)-1.87f,fabsf(p.z-.2f)-1.17f);V c=ENV==2?v(.10f,.13f,.24f):v(.34f,.31f,.29f);if(ed>-.05f&&ed<-.02f)c=v(.50f,.38f,.14f);t.al=ml(c,.7f+.6f*ns(ml(p,70)));t.ro=.95f;break;}
case GRASS:{float z=p.z;int pit=fabsf(p.x)<1.5f;V c=ml(fr(z/5.2f)<.5f?v(.050f,.175f,.030f):v(.075f,.235f,.040f),.65f+.7f*fb(v(p.x*34,0,p.z*34)));if(pit){c=ml(v(.50f,.38f,.21f),.75f+.45f*fb(v(p.x*6,0,p.z*3)));c=mixv(c,v(.20f,.28f,.09f),.25f*ss(.5f,.62f,fb(v(p.x*19,3,p.z*19))));if((fabsf(z-CRZ)<.025f)&&fabsf(p.x)<1.4f)c=v(.80f,.80f,.78f);}t.al=c;t.ro=.85f;break;}
case FRAME:t.al=v(.016f,.016f,.018f);t.ro=.35f;break;case CEIL:t.al=v(.30f,.27f,.25f);t.ro=.9f;break;
case BATM:t.al=ml(v(.68f,.47f,.25f),.75f+.45f*fb(v(p.x*60,p.y*8,p.z*60)));t.ro=.38f;break;case WOOD:t.al=ml(v(.30f,.145f,.062f),.65f+.7f*fb(v(p.x*9,p.y*30,p.z*30)));t.ro=.3f;break;case GRIP:t.al=v(.55f,.03f,.04f);t.ro=.6f;break;
case SLAT:{t.al=ml(v(.21f,.105f,.050f),.65f+.7f*fb(v(p.x*30,p.y*2.5f,p.z*30)));t.ro=.45f;if(fabsf(p.y-2.35f)<.03f)t.em=v(5,3.2f,1.5f);break;}
case DARK:t.al=v(.022f,.022f,.026f);t.ro=.3f;break;case SCREEN:{float q=fr(p.y*26+p.x*9);t.al=v(.02f,.02f,.02f);t.em=q<.35f?v(.25f,1.5f,.7f):v(.35f,.75f,1.7f);break;}
case RED:t.al=v(.55f,.03f,.035f);t.ro=.3f;break;case BLUE:t.al=v(.035f,.09f,.45f);t.ro=.3f;break;case GREEN:t.al=v(.012f,.235f,.085f);t.ro=.4f;break;case WHITE:t.al=v(.80f,.80f,.78f);t.ro=.45f;break;case CLOTH:t.al=v(.03f,.05f,.13f);t.ro=.9f;break;
case FUR:t.al=ml(v(.72f,.36f,.07f),.6f+.7f*ns(ml(p,160)));t.ro=.9f;break;case FUR2:t.al=ml(v(.80f,.74f,.62f),.7f+.5f*ns(ml(p,160)));t.ro=.9f;break;
case GLOW:t.al=v(1,1,1);t.em=v(6,4.4f,2.2f);break;case GLOWB:t.al=v(1,1,1);t.em=v(.8f,2.4f,6);break;case GLOWR:t.al=v(1,1,1);t.em=v(5,.5f,.4f);break;case BULB:t.al=v(1,1,1);t.em=v(9,6,3);break;
case CARD1:t.al=v(.62f,.04f,.05f);t.ro=.14f;t.me=.5f;break;case CARD2:t.al=v(.04f,.10f,.48f);t.ro=.14f;t.me=.5f;break;case CARD3:t.al=v(.03f,.32f,.16f);t.ro=.14f;t.me=.5f;break;
case URN:t.al=ml(v(.52f,.22f,.09f),.7f+.5f*fb(v(p.x*40,p.y*12,p.z*40)));t.ro=.3f;break;case BINM:t.al=v(.02f,.13f,.06f);t.ro=.35f;break;case BOARD:t.al=board(p);t.ro=.55f;break;}
return t;}
typedef struct{unsigned long long s;}RN;static __thread RN rn;S float R(){rn.s^=rn.s<<13;rn.s^=rn.s>>7;rn.s^=rn.s<<17;return((rn.s*2685821657736338717ull)>>40)/16777216.f;}
static int tr(V o,V d,float tm,float*t,H*h,int st){float x=*t;for(int i=0;i<st;i++){*h=map(ad(o,ml(d,x)));if(h->d<.00035f+.00022f*x){*t=x;return 1;}x+=h->d*.93f;if(x>tm)break;}*t=tm;return 0;}
static V nrm(V p){const float e=.0005f;V a=v(1,-1,-1),b=v(-1,-1,1),c=v(-1,1,-1),d=v(1,1,1);return nm(ad(ad(ml(a,map(ad(p,ml(a,e))).d),ml(b,map(ad(p,ml(b,e))).d)),ad(ml(c,map(ad(p,ml(c,e))).d),ml(d,map(ad(p,ml(d,e))).d))));}
S void bas(V n,V*a,V*b){*a=nm(fabsf(n.y)<.9f?cr(n,v(0,1,0)):cr(n,v(1,0,0)));*b=cr(n,*a);}
S V cosd(V n){V a,b;bas(n,&a,&b);float r=sqrtf(R()),f=6.2831853f*R();return nm(ad(ad(ml(a,r*cosf(f)),ml(b,r*sinf(f))),ml(n,sqrtf(mx(0,1-r*r)))));}
S float ggx(V n,V l,V w,float ro,float f0,float*F){V h=nm(ad(l,w));float a=ro*ro,a2=a*a,nh=mx(dt(n,h),0),nl=mx(dt(n,l),1e-3f),nv=mx(dt(n,w),1e-3f),d=nh*nh*(a2-1)+1;*F=f0+(1-f0)*powf(1-mx(dt(h,w),0),5);float k=a*.5f;return a2/(3.14159f*d*d)*.25f/((nl*(1-k)+k)*(nv*(1-k)+k));}

static V rad(V o,V d,V*Al,V*N,float*Z){V c=v(0,0,0),T=v(1,1,1);int spec=1,gc=0;for(int b=0;b<4;b++){float tm=ENV==1?30:40,t=b?.0015f:.02f;float tg=(-2.75f-o.z)/d.z;int gl=ENV==0&&d.z<-1e-4f&&tg>0;if(gl)tm=tg;H h;int hit=tr(o,d,tm,&t,&h,b?110:220);
if(!hit){if(ENV==1){if(!b){*Al=v(1,1,1);*N=v(0,0,1);*Z=30;}V s=crowd(d.y<-.03f?v(d.x,-.02f,d.z):d);if(!spec){float M=mx(s.x,mx(s.y,s.z));if(M>.8f)s=ml(s,.8f/M);}return ad(c,mu(T,s));}if(!gl)return ad(c,mu(T,ENV==2?ml(v(.62f,.52f,.42f),.25f+.75f*ss(-.2f,.7f,d.y)):v(.10f,.09f,.10f)));V gp=ad(o,ml(d,tg));float f=.04f+.96f*powf(1-fabsf(d.z),5);if(!b){*Al=v(1,1,1);*N=v(0,0,1);*Z=30;}
if(b<2&&R()<f){o=ad(gp,v(0,0,.004f));d.z=-d.z;spec=1;continue;}V s=sky(d);if(!spec)s=v(mn(s.x,1.2f),mn(s.y,1.2f),mn(s.z,1.2f));return ad(c,mu(T,s));}
V p=ad(o,ml(d,t)),n=nrm(p);if(dt(n,d)>0)n=ml(n,-1);MT m=mat(h,p,n);if(!b&&!gc){*Al=m.em.x>0?v(1,1,1):m.al;*N=n;*Z=t;}if(m.em.x>0)return ad(c,mu(T,spec?m.em:ml(m.em,.5f)));
if(h.m==GLASS){float f=.05f+.95f*powf(1-fabsf(dt(n,d)),5);if(R()<f)d=sb(d,ml(n,2*dt(n,d)));T=mu(T,v(.97f,.985f,.99f));o=ad(p,ml(d,.006f));spec=1;if(gc++<7)b--;continue;}
V w=ml(d,-1);float ro=mx(m.ro,.05f);for(int q=0;q<(b?1:2);q++){int k=R()*NL;if(k>=NL)k=0;const LT*L=LS+k;V to=sb(L->p,p);float D2=dt(to,to),D=sqrtf(D2);if(D>L->r*1.02f){V u=ml(to,1/D);float ct=sqrtf(mx(0,1-L->r*L->r/D2)),z=1-R()*(1-ct),sn=sqrtf(mx(0,1-z*z)),f=6.2831853f*R();V a,e;bas(u,&a,&e);V l=ad(ad(ml(a,sn*cosf(f)),ml(e,sn*sinf(f))),ml(u,z));float nl=dt(n,l),wr=m.ss,nd=mx(0,(nl+wr)/(1+wr));if(nd>0){float ts=.004f;H hs;V so=ad(p,ml(n,.0025f));float te=D-L->r-.02f;int sh=tr(so,l,te,&ts,&hs,80);if(sh&&hs.m==GLASS)sh=0;if(!sh){float pd=6.2831853f*(1-ct)*NL/(b?1:2);float F,g=ggx(n,l,w,mx(ro,.12f),m.f0,&F);V df=ml(m.al,(1-m.me)*(1-F)*nd/3.14159f);V sp=m.me>.3f?ml(m.al,g*mx(nl,0)):v(F*g*mx(nl,0),F*g*mx(nl,0),F*g*mx(nl,0));V e_=mu(mu(T,ad(df,sp)),ml(L->e,pd));float M=mx(e_.x,mx(e_.y,e_.z)),C=b?2.5f:9;if(M>C)e_=ml(e_,C/M);c=ad(c,e_);}}}}
float F=m.f0+(1-m.f0)*powf(1-mx(0,dt(n,w)),5)*(1-.8f*ro);if(R()<(m.me>F?m.me:F)){V r=sb(d,ml(n,2*dt(n,d)));r=nm(ad(r,ml(cosd(n),ro*ro*.9f)));if(dt(r,n)<=0)return c;d=r;if(m.me>.3f)T=mu(T,m.al);spec=ro<.3f;}else{d=cosd(n);T=mu(T,m.al);spec=0;}o=ad(p,ml(n,.0025f));if(b>1){float q=mx(T.x,mx(T.y,T.z));if(R()>q)return c;T=ml(T,1/mx(q,.05f));}}return c;}
int main(int ac,char**av){int W=atoi(av[1]),HH=atoi(av[2]),N=atoi(av[3]);SC=atoi(av[4]);setup();float*B=calloc(W*HH*10,4);V eye=CE,at_=CA,f=nm(sb(at_,eye)),s=nm(cr(f,v(0,1,0))),u=cr(s,f);float fv=CF_,foc=FO>0?FO:dt(sb(at_,eye),f),ap=AP;
#pragma omp parallel for schedule(dynamic,4)
for(int y=0;y<HH;y++)for(int x=0;x<W;x++){float*o=B+(y*W+x)*10;rn.s=(y*(unsigned long long)W+x+1)*9781ull+SC*7919ull*1000003ull;for(int k=0;k<5;k++)R();for(int n=0;n<N;n++){float px=((x+R())/W*2-1)*W/HH,py=(1-(y+R())/HH*2);V d=nm(ad(f,ad(ml(s,px*fv),ml(u,py*fv))));V fp=ad(eye,ml(d,foc/dt(d,f)));float r=ap*sqrtf(R()),a=6.2831853f*R();V e=ad(eye,ad(ml(s,r*cosf(a)),ml(u,r*sinf(a))));V al=v(0,0,0),nn=v(0,0,0);float z=0;V c=rad(e,nm(sb(fp,e)),&al,&nn,&z);if(!(c.x==c.x)||!(c.y==c.y)||!(c.z==c.z))c=v(0,0,0);float M=mx(c.x,mx(c.y,c.z));if(M>12)c=ml(c,12/M);o[0]+=c.x;o[1]+=c.y;o[2]+=c.z;o[3]+=al.x;o[4]+=al.y;o[5]+=al.z;o[6]+=nn.x;o[7]+=nn.y;o[8]+=nn.z;o[9]+=z;}for(int k=0;k<10;k++)o[k]/=N;}
FILE*F=fopen(av[5],"wb");fwrite(B,4,W*HH*10,F);fclose(F);return 0;}
