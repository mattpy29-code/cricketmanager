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
enum{SKIN=1,HAIR,SUIT,SHIRT,KIT,PANT,TROU,SHOE,TRAIN,LEATH,TOP,BRASS,PAPER,PEN,BALL,GLASS,FLOOR,RUG,FRAME,CEIL,WOOD,SLAT,EYE,SHADE,BULB,GRIP,CUSH,LIP,PLANT,WATCH};
typedef struct{float d;int m;int w;}H;
S void un(H*h,float d,int m){if(d<h->d){h->d=d;h->m=m;}}
static const V PP[2]={{-.77f,0,-.16f},{.77f,0,-.12f}};static const float PA[2]={1.02f,-1.00f};
S V loc(V p,int i){return ry(sb(p,PP[i]),PA[i]);}
// where each head sits, and the way it looks
static const V HC[2]={{0,1.315f,.085f},{0,1.245f,.325f}};static const float HY[2]={-.10f,.12f},HP[2]={-.02f,-.10f};
S V hloc(V p,int i){V q=sb(p,HC[i]);q=ry(q,HY[i]);return rx(q,HP[i]);}
static void head(V p,int i,H*h){float b=ln(sb(p,v(0,-.01f,0)))-.19f;if(b>.06f){un(h,b,SKIN);return;}V s=v(fabsf(p.x),p.y,p.z);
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
// hair: a shell over the skull, cut off at a hairline
V q=sb(p,v(0,.038f,-.014f));float n=i?.0035f*(ns(ml(p,150))-.5f)*2:.0011f*sinf(p.x*520+p.z*60+7*ns(ml(p,26)))+.0016f*(ns(v(p.x*260,p.y*60,p.z*40))-.5f);float sh=el(q,i?v(.084f,.101f,.104f):v(.084f,.105f,.106f))+n;
if(!i)sh=smin(sh,cap(p,v(-.04f,.118f,.045f),v(.05f,.128f,.025f),.020f,.016f)+n,.04f);
float line=.062f-(p.z>.02f?0:.062f*ss(.02f,-.02f,p.z))-.085f*ss(-.03f,-.085f,p.z)+ (s.x>.05f&&p.z>.0f?-.030f*ss(.05f,.07f,s.x):0);
float hd=mx(sh,(line-p.y)*.7f);hd=mx(hd,-(ln(v(s.x-.084f,(p.y+.002f)*.8f,p.z+.008f))-.026f));un(h,hd*.8f,HAIR);}
// an open hand pointing along +y from the wrist at 0, palm to +z
static float hand(V p,float curl,float sp){if(ln(p)>.30f)return ln(p)-.24f;float d=bx(sb(p,v(0,.045f,0)),v(.038f,.045f,.0135f),.012f);for(int f=0;f<4;f++){float x=-.029f+f*.0193f,l=(float[]){.060f,.072f,.068f,.052f}[f],a=curl*(.8f+.12f*f),sx=(f-1.5f)*sp;V A=v(x,.086f,0),B=ad(A,v(sx*l*.5f,cosf(a)*l*.55f,sinf(a)*l*.55f)),C=ad(B,v(sx*l*.4f,cosf(a*2.1f)*l*.5f,sinf(a*2.1f)*l*.5f));d=smin(d,mn(cap(p,A,B,.0092f,.0085f),cap(p,B,C,.0085f,.0070f)),.006f);}
V A=v(-.030f,.022f,.006f),B=v(-.058f,.055f,.022f),C=v(-.060f,.086f,.030f+curl*.012f);d=smin(d,cap(p,A,B,.0135f,.0105f),.014f);d=smin(d,cap(p,B,C,.0105f,.008f),.004f);return d;}
// put a hand at w, pointing along y, palm facing z
S V fr3(V p,V w,V y,V z){y=nm(y);V x=nm(cr(y,z));z=cr(x,y);p=sb(p,w);return v(dt(p,x),dt(p,y),dt(p,z));}
typedef struct{V sh[2],elb[2],ha[2];}A3;
static const A3 AR[2]={{{{-.185f,1.075f,.035f},{.185f,1.075f,.035f}},{{-.275f,.80f,.13f},{.285f,.835f,.15f}},{{-.205f,.665f,.345f},{.215f,.985f,.375f}}},{{{-.18f,1.000f,.240f},{.18f,1.000f,.240f}},{{-.235f,.700f,.335f},{.235f,.700f,.335f}},{{-.062f,.760f,.555f},{.062f,.760f,.555f}}}};
static void person(V p,int i,H*h){float b=bx(sb(p,v(0,.72f,.20f)),v(.36f,.78f,.50f),.05f);if(b>.10f){un(h,b,SUIT);return;}
head(hloc(p,i),i,h);V s=v(fabsf(p.x),p.y,p.z);const A3*a=AR+i;
float fold=.0055f*(fb(v(p.x*9+p.y*5,p.y*13-p.z*6,p.z*9))-.47f)*2+.0028f*sinf((p.y*1.0f+.55f*fabsf(p.x)+.25f*fb(ml(p,7)))*85)*ss(.98f,.70f,p.y);
V hip=v(0,.565f,-.01f),mid=i?v(0,.72f,.07f):v(0,.78f,.005f),top=i?v(0,.94f,.205f):v(0,1.00f,.015f);V e=v(p.x*.66f,p.y,p.z);
float t=mn(cap(e,hip,mid,.112f,.108f),cap(e,mid,top,.108f,.112f));V S0=a->sh[0],S1=a->sh[1];t=smin(t,cap(p,S0,S1,.062f,.062f),.11f);V nk=i?v(0,1.06f,.265f):v(0,1.135f,.035f);t=smin(t,cap(p,top,nk,.075f,.058f),.08f);
if(i){float co=fabsf(ln(v(p.x,(p.y-1.095f)*1.5f+(p.z-.28f)*.5f,(p.z-.285f)))-.066f)-.006f;co=mx(co,fabsf(p.y-1.095f+(p.z-.28f)*.15f)-.022f);t=smin(t,co,.016f);}
for(int k=0;k<2;k++){float u=smin(cap(p,a->sh[k],a->elb[k],.059f,.046f),cap(p,a->elb[k],mixv(a->elb[k],a->ha[k],.93f),.046f,.034f),.018f);t=smin(t,u,.030f);}
float body=t+fold;if(!i){float c=p.z>0?1:0,vy=(p.y-.80f),vw=.072f*vy/.30f;if(c&&vy>0&&p.y<1.16f){float lw=vw+.040f*ss(0,.12f,vy);float ax=fabsf(p.x);if(ax>vw-.004f&&ax<lw)body-=.0045f;else if(ax<=vw-.004f)body+=.006f;if(ax<.022f-.006f*vy)body-=.0075f;}}
un(h,body*.82f,i?KIT:SUIT);
if(!i){float co=fabsf(ln(v(p.x,0,p.z-.035f))-.064f)-.005f;co=mx(co,fabsf(p.y-1.155f+(p.z-.03f)*.35f)-.024f);co=mx(co,-(mx(.018f-s.x,-(p.z-.06f))));un(h,co*.8f,SHIRT);
for(int k=0;k<2;k++){V w=a->ha[k],d=nm(sb(w,a->elb[k]));un(h,cap(p,sb(w,ml(d,.030f)),sb(w,ml(d,.008f)),.031f,.0305f),SHIRT);}V w=a->ha[1],d=nm(sb(w,a->elb[1]));}
// hands
if(!i){un(h,hand(fr3(p,a->ha[1],v(-.30f,.62f,.72f),v(-.45f,.62f,-.35f)),.38f,.18f),SKIN);un(h,hand(fr3(p,a->ha[0],v(.10f,-.28f,1),v(0,-1,-.3f)),.42f,.05f),SKIN);}
else{V q=sb(p,v(0,.795f,.600f));float g=hand(fr3(p,a->ha[0],v(.62f,.34f,.55f),v(.75f,-.1f,-.75f)),1.05f,.02f);g=smin(g,hand(fr3(v(-p.x,p.y-.006f,p.z+.004f),a->ha[0],v(.62f,.34f,.55f),v(.75f,-.1f,-.75f)),1.15f,.02f),.004f);un(h,g,SKIN);}
// legs
float lf=.006f*(fb(v(p.x*11,p.y*9+p.z*14,p.z*7))-.47f)*2;V kn=i?v(.165f,.545f,.425f):v(.135f,.540f,.43f),an=i?v(.175f,.115f,.36f):v(.13f,.115f,.46f);float l=smin(cap(s,v(.085f,.555f,.0f),kn,.090f,.066f),cap(s,kn,an,.066f,i?.050f:.052f),.03f)+lf;un(h,l*.85f,i?PANT:TROU);
float sh=smin(el(sb(s,ad(an,v(.008f,-.070f,.075f))),v(.047f,.043f,.135f)),el(sb(s,ad(an,v(0,-.045f,-.005f))),v(.043f,.060f,.055f)),.04f);sh=mx(sh,-(p.y-.003f));if(i)sh=mn(sh,mx(el(sb(s,ad(an,v(.008f,-.095f,.070f))),v(.054f,.030f,.150f)),-(p.y-.002f)));un(h,sh*.9f,i?TRAIN:SHOE);}
static void chair(V p,H*h){float b=bx(sb(p,v(0,.48f,-.05f)),v(.56f,.52f,.56f),.05f);if(b>.12f){un(h,b,LEATH);return;}
float d=bx(sb(p,v(0,.365f,.02f)),v(.325f,.095f,.385f),.055f);float pf=ss(.0f,.3f,d+.3f);d=smin(d,bx(sb(p,v(0,.21f,-.05f)),v(.43f,.085f,.42f),.03f),.015f);
V q=rx(sb(p,v(0,.67f,-.37f)),.16f);d=smin(d,bx(q,v(.40f,.33f,.085f),.075f),.02f);V s=v(fabsf(p.x),p.y,p.z);d=smin(d,bx(sb(s,v(.425f,.38f,-.04f)),v(.072f,.235f,.415f),.06f),.02f);un(h,d-.0009f*ns(ml(p,120)),LEATH);un(h,cap(v(fabsf(p.x),p.y,fabsf(p.z+.05f)),v(.37f,.13f,.36f),v(.39f,0,.38f),.014f,.009f),BRASS);}
static const V TB={.02f,0,.36f};
static H map(V p){H h={1e9f,0,0};un(&h,p.y,FLOOR);un(&h,2.95f-p.y,CEIL);
{V r=sb(p,v(0,.006f,.2f));un(&h,bx(r,v(1.95f,.010f,1.15f),.006f)-.0015f*ns(ml(p,90)),RUG);}
// window frames
if(p.z<-1.9f){float X=p.x-1.55f*floorf(p.x/1.55f+.5f);un(&h,bx(v(X,p.y-1.5f,p.z+2.75f),v(.026f,1.6f,.05f),.006f),FRAME);un(&h,bx(v(0,p.y-.04f,p.z+2.75f),v(9,.05f,.07f),.006f),FRAME);un(&h,bx(v(0,p.y-2.80f,p.z+2.75f),v(9,.16f,.09f),.006f),FRAME);}else un(&h,p.z+1.98f+.62f,FRAME);
// wood wall on the right
{float X=3.05f-p.x;float g=p.z-.11f*floorf(p.z/.11f+.5f);un(&h,X,SLAT);un(&h,bx(v(X,p.y-1.5f,g),v(.045f,1.6f,.036f),.006f),SLAT);}
un(&h,p.x+5.5f,CEIL);
// shelf on that wall, with a cup and balls
{V q=sb(p,v(2.78f,1.02f,-1.15f));float b=bx(q,v(.3f,.5f,.75f),.02f);if(b>.15f)un(&h,b,BRASS);else{un(&h,bx(sb(q,v(0,-.42f,0)),v(.24f,.018f,.7f),.004f),WOOD);V c=sb(q,v(-.02f,-.28f,.05f));float r=sqrtf(c.x*c.x+c.z*c.z);float pr=.05f+.055f*ss(0,.25f,c.y);float u=mx(fabsf(r-pr)-.005f,fabsf(c.y-.13f)-.13f);u=mn(u,cy(sb(c,v(0,-.05f,0)),.014f,.06f,.004f));u=mn(u,cy(sb(c,v(0,-.11f,0)),.055f,.012f,.004f));V t=v(fabsf(c.x),c.y-.15f,c.z);V t2=v(c.x,c.y-.15f,fabsf(c.z)-.10f);float to=sqrtf(t2.y*t2.y+t2.z*t2.z)-.05f;u=mn(u,sqrtf(to*to+c.x*c.x)-.007f);un(&h,u*.7f,BRASS);}}
// sofa along the glass
{float b=bx(sb(p,v(-2.3f,.40f,-2.05f)),v(1.3f,.45f,.5f),.05f);if(b>.1f)un(&h,b,CUSH);else{un(&h,bx(sb(p,v(-2.3f,.27f,-2.0f)),v(1.2f,.16f,.42f),.05f),CUSH);un(&h,bx(sb(p,v(-2.3f,.52f,-2.35f)),v(1.2f,.26f,.11f),.07f),CUSH);}}
// floor lamp, behind the player
{V q=sb(p,v(2.05f,0,-1.75f));un(&h,cap(q,v(0,0,0),v(0,1.52f,0),.011f,.011f),BRASS);un(&h,cy(q,.15f,.012f,.005f),BRASS);V s=sb(q,v(0,1.62f,0));float r=sqrtf(s.x*s.x+s.z*s.z);un(&h,mx(fabsf(r-.20f+.10f*(s.y+.14f))-.004f,fabsf(s.y)-.14f)*.9f,SHADE);}
// hanging lights over the table
for(int k=0;k<3;k++){V c=v(-.34f+.34f*k,1.98f+(k==1?.13f:0),-.55f+.18f*(k&1));un(&h,ln(sb(p,c))-.068f,BULB);un(&h,cap(p,ad(c,v(0,.07f,0)),ad(c,v(0,1,0)),.004f,.004f),FRAME);un(&h,cy(sb(p,ad(c,v(0,.075f,0))),.026f,.022f,.005f),BRASS);}
// table and what is on it
{V q=sb(p,TB);float b=cy(sb(q,v(0,.3f,0)),.52f,.36f,.02f);if(b>.12f)un(&h,b,TOP);else{un(&h,cy(sb(q,v(0,.432f,0)),.46f,.016f,.008f),TOP);un(&h,mx(fabsf(sqrtf(q.x*q.x+q.z*q.z)-.455f)-.006f,fabsf(q.y-.432f)-.0165f),BRASS);un(&h,cy(sb(q,v(0,.21f,0)),.05f+.10f*ss(.18f,-.0f,q.y),.215f,.006f)*.8f,BRASS);
V c=ry(sb(q,v(.08f,.4515f,.02f)),.35f);un(&h,bx(c,v(.105f,.0025f,.148f),.0008f),PAPER);V c2=ry(sb(q,v(.055f,.4485f,.0f)),.12f);un(&h,bx(c2,v(.105f,.0015f,.148f),.0006f),PAPER);un(&h,cap(c,v(.02f,.0085f,.09f),v(.085f,.0085f,-.03f),.0045f,.0038f),PEN);
V bl=sb(q,v(-.24f,.4845f,.17f));un(&h,(ln(bl)-.036f),BALL);
for(int k=0;k<2;k++){V g=sb(q,k?v(.33f,.448f,-.02f):v(-.26f,.448f,-.14f));float r=sqrtf(g.x*g.x+g.z*g.z);un(&h,mx(mx(r-.036f,-(mx(r-.033f,.010f-g.y))),mx(-g.y,g.y-.105f)),GLASS);}}}
// bat leaning on the player's chair
{V a=v(1.30f,.02f,.86f),t=v(1.10f,.90f,.40f);V y=nm(sb(t,a));V q=fr3(p,a,y,v(-.35f,.0f,1));if(ln(sb(q,v(0,.45f,0)))<.62f){float th=.016f+.022f*(1-ss(0,.055f,fabsf(q.x)));float d=bx(sb(q,v(0,.29f,-.006f)),v(.054f,.285f,th),.010f);d=smin(d,cap(q,v(0,.55f,0),v(0,.62f,0),.030f,.017f),.05f);un(&h,d*.8f,WOOD);un(&h,cap(q,v(0,.61f,0),v(0,.87f,0),.0165f,.0175f)-.001f*sinf(q.y*500),GRIP);}else un(&h,ln(sb(q,v(0,.45f,0)))-.54f,WOOD);}
for(int i=0;i<2;i++){V l=loc(p,i);chair(l,&h);person(l,i,&h);}
return h;}
// the city at dusk, by direction
static V sky(V d){float y=d.y;V c=mixv(v(.95f,.42f,.20f),v(.36f,.24f,.42f),ss(-.02f,.13f,y));c=mixv(c,v(.045f,.075f,.21f),ss(.06f,.50f,y));c=ml(c,.62f);if(y<.0f)c=mixv(c,v(.05f,.045f,.08f),ss(0,-.10f,y));float a=atan2f(d.x,-d.z);
for(int k=4;k>=0;k--){float D=(float[]){1,1.5f,2.2f,3.2f,4.6f}[k];float w=.115f/D*1.35f,u=a/w+k*7.3f;int i=floorf(u);float f=u-i,hh=h3(i,k,5),top=(-.13f+.27f*hh*hh+.07f*h3(i,k,9))/powf(D,.62f)+.012f*k;if(f<.05f||f>.95f)continue;if(h3(i,k,11)>.6f&&f>.28f&&f<.72f)top+=.035f/D;if(y<top){V b=mixv(v(.018f,.020f,.040f),v(.26f,.16f,.22f),k*.17f);float gx=(f-.05f)*w/(.0065f/powf(D,.5f)),gy=(y+1)/(.0085f/powf(D,.5f));int X=floorf(gx)+i*40,Y=floorf(gy);float q=h3(X,Y,k+20),r=h3(X/3,Y,k+40);float o=(fr(gx)>.2f&&fr(gx)<.85f&&fr(gy)>.25f&&fr(gy)<.8f);if(o&&(q<.07f||r<.055f)){V l=h3(X,Y,k+60)<.72f?v(1,.66f,.30f):v(.62f,.80f,1);b=ad(b,ml(l,(.40f+1.5f*h3(X,Y,77)*h3(X,Y,77))*(1-.12f*k)));}c=b;if(k<2&&y>top-.004f)c=ad(c,v(.5f,.08f,.06f));}}
if(y<-.17f){float g=ns(v(a*60,1/(-y)*14,0));if(g>.72f)c=ad(c,ml(v(1,.55f,.2f),1.6f));}return c;}
typedef struct{V p;float r;V e;}LT;
static const LT LS[]={{{-.34f,1.98f,-.55f},.068f,{34,21,11}},{{0,2.11f,-.37f},.068f,{34,21,11}},{{.34f,1.98f,-.55f},.068f,{34,21,11}},{{-.5f,2.6f,2.8f},.45f,{11.f,9.4f,8.0f}},{{2.05f,1.62f,-1.75f},.15f,{9,5.2f,2.4f}},{{-3.2f,1.9f,-1.5f},.45f,{2.0f,2.9f,5.6f}},{{2.6f,2.3f,-.9f},.28f,{9.f,6.6f,4.6f}}};
#define NL 7
typedef struct{V al;float ro,f0,me;V em;float ss;}MT;
static float stamp(float a,float b,float x){return ss(a-.003f,a,x)*(1-ss(b,b+.003f,x));}
static MT mat(int m,V p,V n){MT t={v(.5f,.5f,.5f),.6f,.04f,0,v(0,0,0),0};V l0=loc(p,0),l1=loc(p,1);int i=p.x>0;V l=i?l1:l0;
switch(m){case SKIN:{V q=hloc(l,i);V c=i?v(.40f,.215f,.125f):v(.72f,.44f,.32f);c=ml(c,.90f+.2f*fb(ml(p,45)));if(ln(q)<.16f){float s=fabsf(q.x);c=mixv(c,mu(c,v(1.10f,.78f,.74f)),.55f*ss(.035f,.0f,ln(sb(v(s,q.y,q.z),v(.045f,-.028f,.070f)))));if(i){float be=ss(-.030f,-.055f,q.y-.35f*mx(0,-.02f-q.z*0)-.25f*ss(.02f,-.02f,q.z)*.1f)*ss(-.03f,.0f,q.z)*(q.y>-.125f);be*=1-ss(.020f,.012f,s)*ss(-.050f,-.046f,q.y)*0;float mu_=ss(.006f,.002f,fabsf(q.y+.046f))*ss(.028f,.020f,s)*(q.z>.06f);be=mx(be*(1-.75f*ss(.024f,.016f,s)*ss(-.076f,-.070f,q.y)),mu_);c=mixv(c,v(.030f,.018f,.013f),be*(.62f+.25f*ns(ml(p,700))));}else{float be=ss(-.038f,-.062f,q.y)*ss(-.02f,.01f,q.z)*(q.y>-.125f);c=mixv(c,v(.42f,.36f,.33f),be*.16f);}}t.al=c;t.ro=.48f;t.f0=.03f;t.ss=.3f;break;}
case LIP:{V q=hloc(l,i);float cu=-.0605f+6.f*q.x*q.x;t.al=mixv(i?v(.36f,.165f,.115f):v(.66f,.345f,.27f),v(.13f,.045f,.04f),ss(.0016f,.0006f,fabsf(q.y-cu)));}t.ro=.4f;break;
case HAIR:t.al=i?v(.016f,.011f,.009f):mixv(v(.10f,.085f,.075f),v(.38f,.36f,.34f),ss(.02f,-.05f,hloc(l,0).y)*.8f+.25f*ns(ml(p,220)));t.ro=.45f;break;
case EYE:{V q=hloc(l,i);V e=sb(v(fabsf(q.x),q.y,q.z),v(.031f,.0085f,.0745f));V e2=sb(q,v(q.x>0?.031f:-.031f,.0085f,.0745f));float r=sqrtf(e2.x*e2.x+e2.y*e2.y);t.al=r<.0035f?v(.01f,.01f,.01f):r<.0068f?(i?v(.10f,.05f,.025f):v(.16f,.24f,.30f)):v(.74f,.70f,.67f);t.ro=.08f;break;}
case SUIT:{V c=ml(v(.030f,.042f,.085f),.9f+.3f*ns(ml(p,600)));float vy=l0.y-.80f,vw=.072f*vy/.30f,ax=fabsf(l0.x);if(l0.z>0&&vy>0&&l0.y<1.17f){if(ax<.022f-.006f*vy)c=fr((l0.y+l0.x*.8f)*26)<.22f?v(.72f,.52f,.20f):v(.30f,.022f,.035f);else if(ax<vw-.004f)c=v(.80f,.82f,.86f);else if(ax<vw+.040f*ss(0,.12f,vy))c=ml(c,.72f);}if(l0.z>0&&ax<.009f&&fabsf(l0.y-.755f)<.009f)c=v(.01f,.01f,.012f);
V pk=sb(l0,v(.098f,.985f,0));if(l0.z>.03f&&fabsf(pk.x)<.024f&&pk.y>-.006f&&pk.y<.010f+.008f*sinf(pk.x*260))c=v(.85f,.85f,.88f);t.al=c;t.ro=.78f;t.f0=.035f;break;}
case SHIRT:t.al=v(.82f,.84f,.88f);t.ro=.7f;break;
case KIT:{V c=v(.012f,.235f,.085f);float yy=l1.y-.45f*l1.z+.28f*fabsf(l1.x);if(yy>.905f&&yy<.945f)c=v(.86f,.86f,.84f);else if(yy>=.945f&&yy<.957f)c=v(.80f,.54f,.08f);if(l1.y>1.072f&&fabsf(l1.x)<.09f&&l1.z>.19f)c=v(.84f,.84f,.82f);if(fabsf(l1.x)<.0035f&&l1.z>.2f)c=v(.02f,.02f,.02f);V e=AR[1].elb[0],hh=AR[1].ha[0];float q=dt(sb(v(-fabsf(l1.x),l1.y,l1.z),e),nm(sb(hh,e)));float L=ln(sb(hh,e));if(l1.z>.38f&&q>L*.80f)c=v(.84f,.84f,.82f);t.al=ml(c,.9f+.2f*ns(ml(p,500)));t.ro=.55f;break;}
case PANT:{V c=v(.016f,.018f,.022f);t.al=c;t.ro=.6f;break;}case TROU:t.al=ml(v(.030f,.042f,.085f),.95f);t.ro=.78f;break;case SHOE:t.al=v(.060f,.024f,.012f);t.ro=.16f;break;case TRAIN:t.al=p.y<.022f?v(.75f,.50f,.07f):v(.78f,.78f,.78f);t.ro=.5f;break;
case LEATH:t.al=ml(v(.44f,.215f,.095f),.72f+.55f*fb(ml(p,16)));t.ro=.36f;break;case CUSH:t.al=v(.16f,.15f,.17f);t.ro=.9f;break;
case TOP:{float q=fb(ad(ml(p,5),ml(v(1,1,1),2*fb(ml(p,3)))));float ve=ss(.035f,0,fabsf(q-.47f));t.al=mixv(v(.018f,.019f,.022f),v(.55f,.52f,.47f),ve*.55f);t.ro=.07f;break;}
case BRASS:t.al=v(.92f,.66f,.30f);t.ro=.22f;t.me=1;break;
case PAPER:{V c=ry(sb(sb(p,TB),v(.08f,.4515f,.02f)),.35f);V k=v(.86f,.85f,.82f);float ly=fr(c.z*85);if(n.y>.7f&&p.y>.4525f&&fabsf(c.x)<.082f&&c.z>-.105f&&c.z<.085f&&ly<.38f&&c.x<.03f+.05f*h3(floorf(c.z*85),3,3))k=v(.20f,.20f,.24f);if(n.y>.7f&&c.z<-.115f&&c.z>-.130f&&fabsf(c.x)<.05f)k=v(.10f,.12f,.30f);t.al=k;t.ro=.8f;break;}
case PEN:t.al=v(.02f,.03f,.10f);t.ro=.12f;break;
case BALL:{V q=rz(sb(sb(p,TB),v(-.24f,.4845f,.17f)),.7f);q=ry(q,.5f);float s=fabsf(q.x)/.036f;t.al=v(.44f,.014f,.018f);if(s<.16f&&fr(s*17)<.5f&&sinf(atan2f(q.z,q.y)*60)>-.3f)t.al=v(.80f,.74f,.62f);t.ro=.2f;break;}
case GLASS:t.al=v(.9f,.95f,1);t.ro=.03f;break;
case FLOOR:{float q=fb(ad(ml(p,1.7f),ml(v(1,1,1),2.4f*fb(ml(p,1.1f)))));float ve=ss(.022f,0,fabsf(q-.46f));V c=mixv(v(.070f,.066f,.070f),v(.42f,.38f,.33f),ve*.5f);float gx=fr(p.x/1.2f),gz=fr(p.z/1.2f);if(gx<.004f||gz<.004f)c=ml(c,.4f);t.al=c;t.ro=.10f;t.f0=.05f;break;}
case RUG:{float ed=mx(fabsf(p.x)-1.87f,fabsf(p.z-.2f)-1.07f);V c=v(.34f,.31f,.29f);if(ed>-.05f&&ed<-.02f)c=v(.10f,.09f,.11f);t.al=ml(c,.7f+.6f*ns(ml(p,70)));t.ro=.95f;break;}
case FRAME:t.al=v(.016f,.016f,.018f);t.ro=.35f;break;case CEIL:t.al=v(.30f,.27f,.25f);t.ro=.9f;if(p.y>2.9f&&((fabsf(p.z+2.1f)<.03f)||(fabsf(p.z-1.9f)<.03f)))t.em=v(6,4.2f,2.5f);break;
case WOOD:t.al=ml(v(.62f,.42f,.22f),.75f+.45f*fb(v(p.x*60,p.y*6,p.z*60)));t.ro=.38f;break;case GRIP:t.al=v(.55f,.03f,.04f);t.ro=.6f;break;
case SLAT:t.al=ml(v(.21f,.105f,.050f),.65f+.7f*fb(v(p.x*30,p.y*2.5f,p.z*30)));t.ro=.45f;break;
case SHADE:t.al=v(.8f,.7f,.5f);t.ro=.9f;t.em=v(3.0f,1.75f,.80f);break;case BULB:t.al=v(1,1,1);t.em=v(8.5f,5.6f,3.0f);break;}
return t;}
typedef struct{unsigned long long s;}RN;static __thread RN rn;S float R(){rn.s^=rn.s<<13;rn.s^=rn.s>>7;rn.s^=rn.s<<17;return((rn.s*2685821657736338717ull)>>40)/16777216.f;}
static int tr(V o,V d,float tm,float*t,H*h,int st){float x=*t;for(int i=0;i<st;i++){*h=map(ad(o,ml(d,x)));if(h->d<.00035f+.00022f*x){*t=x;return 1;}x+=h->d*.93f;if(x>tm)break;}*t=tm;return 0;}
static V nrm(V p){const float e=.0005f;V a=v(1,-1,-1),b=v(-1,-1,1),c=v(-1,1,-1),d=v(1,1,1);return nm(ad(ad(ml(a,map(ad(p,ml(a,e))).d),ml(b,map(ad(p,ml(b,e))).d)),ad(ml(c,map(ad(p,ml(c,e))).d),ml(d,map(ad(p,ml(d,e))).d))));}
S void bas(V n,V*a,V*b){*a=nm(fabsf(n.y)<.9f?cr(n,v(0,1,0)):cr(n,v(1,0,0)));*b=cr(n,*a);}
S V cosd(V n){V a,b;bas(n,&a,&b);float r=sqrtf(R()),f=6.2831853f*R();return nm(ad(ad(ml(a,r*cosf(f)),ml(b,r*sinf(f))),ml(n,sqrtf(mx(0,1-r*r)))));}
S float ggx(V n,V l,V w,float ro,float f0,float*F){V h=nm(ad(l,w));float a=ro*ro,a2=a*a,nh=mx(dt(n,h),0),nl=mx(dt(n,l),1e-3f),nv=mx(dt(n,w),1e-3f),d=nh*nh*(a2-1)+1;*F=f0+(1-f0)*powf(1-mx(dt(h,w),0),5);float k=a*.5f;return a2/(3.14159f*d*d)*.25f/((nl*(1-k)+k)*(nv*(1-k)+k));}
static V rad(V o,V d,V*Al,V*N,float*Z){V c=v(0,0,0),T=v(1,1,1);int spec=1;for(int b=0;b<5;b++){float tm=40,t=b?.0015f:.02f;// the glass wall
float tg=(-2.75f-o.z)/d.z;int gl=d.z<-1e-4f&&tg>0;if(gl)tm=tg;H h;int hit=tr(o,d,tm,&t,&h,b?110:220);
if(!hit){if(!gl){return ad(c,mu(T,v(.02f,.02f,.03f)));}V gp=ad(o,ml(d,tg));float f=.04f+.96f*powf(1-fabsf(d.z),5);if(!b){*Al=v(1,1,1);*N=v(0,0,1);*Z=30;}
if(b<2&&R()<f){o=ad(gp,v(0,0,.004f));d.z=-d.z;spec=1;continue;}V s=sky(d);if(!spec)s=v(mn(s.x,1.2f),mn(s.y,1.2f),mn(s.z,1.2f));return ad(c,mu(T,s));}
V p=ad(o,ml(d,t)),n=nrm(p);if(dt(n,d)>0)n=ml(n,-1);MT m=mat(h.m,p,n);if(!b){*Al=h.m==BULB||h.m==SHADE?v(1,1,1):m.al;*N=n;*Z=t;}
if(m.em.x>0){if(spec||h.m==CEIL)c=ad(c,mu(T,m.em));return c;}
if(h.m==GLASS){float f=.05f+.95f*powf(1-fabsf(dt(n,d)),5);if(R()<f)d=sb(d,ml(n,2*dt(n,d)));T=mu(T,v(.97f,.985f,.99f));o=ad(p,ml(d,.006f));spec=1;continue;}
V w=ml(d,-1);float ro=mx(m.ro,.05f);
// light straight from the lamps
for(int q=0;q<(b?1:2);q++){int k=R()*NL;if(k>=NL)k=0;const LT*L=LS+k;V to=sb(L->p,p);float D2=dt(to,to),D=sqrtf(D2);if(D>L->r*1.02f){V u=ml(to,1/D);float ct=sqrtf(mx(0,1-L->r*L->r/D2)),z=1-R()*(1-ct),sn=sqrtf(mx(0,1-z*z)),f=6.2831853f*R();V a,e;bas(u,&a,&e);V l=ad(ad(ml(a,sn*cosf(f)),ml(e,sn*sinf(f))),ml(u,z));float nl=dt(n,l),wr=m.ss;float nd=mx(0,(nl+wr)/(1+wr));if(nd>0){float ts=.004f+.002f*(k<3);H hs;V so=ad(p,ml(n,.0025f));float te=D-L->r-.02f-(k==4?.08f:0)-(k<3?.03f:0);int sh=tr(so,l,te,&ts,&hs,90);if(sh&&hs.m==GLASS)sh=0;if(!sh){float pd=6.2831853f*(1-ct)*NL/(b?1:2);float F,g=ggx(n,l,w,mx(ro,.12f),m.f0,&F);V df=ml(m.al,(1-m.me)*(1-F)*nd/3.14159f);if(wr>0)df=mu(df,v(1.06f,1,.95f));V sp=m.me?ml(m.al,g*mx(nl,0)):v(F*g*mx(nl,0),F*g*mx(nl,0),F*g*mx(nl,0));V e_=mu(mu(T,ad(df,sp)),ml(L->e,pd));float M=mx(e_.x,mx(e_.y,e_.z)),C=b?2.5f:9;if(M>C)e_=ml(e_,C/M);c=ad(c,e_);}}}}
float F=m.f0+(1-m.f0)*powf(1-mx(0,dt(n,w)),5)*(1-.8f*ro);if(m.me||R()<F){V r=sb(d,ml(n,2*dt(n,d)));r=nm(ad(r,ml(cosd(n),ro*ro*.9f)));if(dt(r,n)<=0)return c;d=r;if(m.me)T=mu(T,m.al);spec=ro<.3f;}else{d=cosd(n);T=mu(T,m.al);spec=0;}
o=ad(p,ml(n,.0025f));if(b>1){float q=mx(T.x,mx(T.y,T.z));if(R()>q)return c;T=ml(T,1/mx(q,.05f));}}return c;}
int main(int ac,char**av){int W=atoi(av[1]),HH=atoi(av[2]),N=atoi(av[3]),part=atoi(av[4]),of=atoi(av[5]);float X0=ac>7?atof(av[7]):0,Y0=ac>8?atof(av[8]):0,ZM=ac>9?atof(av[9]):1;float*B=calloc(W*HH*10,4);V eye=v(-.38f,1.38f,3.50f),at=v(-.52f,.93f,0),f=nm(sb(at,eye)),s=nm(cr(f,v(0,1,0))),u=cr(s,f);float fv=.262f,foc=3.55f,ap=.021f;
#pragma omp parallel for schedule(dynamic,4)
for(int y=0;y<HH;y++)for(int x=0;x<W;x++){float*o=B+(y*W+x)*10;rn.s=(y*(unsigned long long)W+x+1)*9781ull+part*7919ull*1000003ull;for(int k=0;k<5;k++)R();for(int n=0;n<N;n++){float px=((x+R())/W*2-1)*W/HH/ZM+X0,py=(1-(y+R())/HH*2)/ZM+Y0;V d=nm(ad(f,ad(ml(s,px*fv),ml(u,py*fv))));V fp=ad(eye,ml(d,foc/dt(d,f)));float r=ap*sqrtf(R()),a=6.2831853f*R();V e=ad(eye,ad(ml(s,r*cosf(a)),ml(u,r*sinf(a))));V al=v(0,0,0),nn=v(0,0,0);float z=0;V c=rad(e,nm(sb(fp,e)),&al,&nn,&z);if(!(c.x==c.x)||!(c.y==c.y)||!(c.z==c.z))c=v(0,0,0);float M=mx(c.x,mx(c.y,c.z));if(M>12)c=ml(c,12/M);o[0]+=c.x;o[1]+=c.y;o[2]+=c.z;o[3]+=al.x;o[4]+=al.y;o[5]+=al.z;o[6]+=nn.x;o[7]+=nn.y;o[8]+=nn.z;o[9]+=z;}for(int k=0;k<10;k++)o[k]/=N;}
FILE*F=fopen(av[6],"wb");fwrite(B,4,W*HH*10,F);fclose(F);return 0;}
