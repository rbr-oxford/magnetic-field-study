"""Independent checks: numerically integrate Biot-Savart and simulate motion, compare with the closed formulas."""
from math import *
mu0=4e-7*pi; k=mu0/(4*pi)
def cross(a,b): return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def bs(path,P,I):
    B=[0,0,0]
    for p,q in zip(path,path[1:]):
        m=[(p[i]+q[i])/2 for i in range(3)]; dl=[q[i]-p[i] for i in range(3)]; r=[P[i]-m[i] for i in range(3)]
        R=sqrt(sum(c*c for c in r)); c=cross(dl,r)
        for i in range(3): B[i]+=k*I*c[i]/R**3
    return B
mag=lambda v:sqrt(sum(c*c for c in v))
bad=0
def chk(n,a,b,tol=2e-3):
    global bad; ok=abs(a-b)<=tol*abs(b); bad+=not ok; print('ok ' if ok else 'BAD',n,f'{a:.6g} vs {b:.6g}')
R,I=.1,5.; loop=lambda n=4000,f=1,x=0:[(R*cos(2*pi*f*i/n),R*sin(2*pi*f*i/n),x) for i in range(n+1)]
chk('coil centre',mag(bs(loop(),(0,0,0),I)),mu0*I/(2*R))
chk('coil axis',mag(bs(loop(),(0,0,.05),I)),mu0*I*R**2/(2*(R**2+.05**2)**1.5))
chk('coil far axis ~ mu0 I a^2/2x^3',mag(bs(loop(),(0,0,5),I)),mu0*I*R**2/(2*5**3))
chk('arc 3/4',mag(bs(loop(f=.75),(0,0,0),I)),mu0*I*(1.5*pi)/(4*pi*R))
a=.05; w=lambda y1,y2,n=20000:[(0,y1+(y2-y1)*i/n,0) for i in range(n+1)]
chk('finite wire',mag(bs(w(-.1,.2),(a,0,0),I)),mu0*I/(4*pi*a)*(sin(atan(.1/a))+sin(atan(.2/a))))
chk('long wire',mag(bs(w(-50,50,200000),(a,0,0),I)),mu0*I/(2*pi*a))
n=1000;L=4.;Rs=.05
def sol(z,L=L,N=20000):
    h=L/N; return sum(mu0*I*Rs**2*n*h/(2*(Rs**2+(z-(-L/2+(i+.5)*h))**2)**1.5) for i in range(N))
chk('solenoid centre',sol(0),mu0*n*I); chk('solenoid end',sol(L/2),mu0*n*I/2)
z=.02;Ls=.2;b1=atan2(Rs,Ls/2+z);b2=pi-atan2(Rs,Ls/2-z)
chk('finite solenoid',sol(z,Ls),mu0*n*I/2*(cos(b1)-cos(b2)))
# toroid: N loops round a ring
Nt=200;Rt=.2;rt=.02;B=[0,0,0]
P=(Rt*cos(pi/Nt),Rt*sin(pi/Nt),0)
for j in range(Nt):
    ph=2*pi*j/Nt; pth=[((Rt+rt*cos(t))*cos(ph),(Rt+rt*cos(t))*sin(ph),rt*sin(t)) for t in [2*pi*i/200 for i in range(201)]]
    b=bs(pth,P,I); B=[B[i]+b[i] for i in range(3)]
chk('toroid',mag(B),mu0*Nt*I/(2*pi*Rt),5e-3)
chk('Ampere loop, off-centre square',(lambda S:sum(sum(mu0*I/(2*pi*(m[0]**2+m[1]**2))*c*d for c,d in((-m[1],q[0]-p[0]),(m[0],q[1]-p[1]))) for p,q in zip(S,S[1:]) for m in [((p[0]+q[0])/2,(p[1]+q[1])/2)]))([(-1+4*i/4000,-2.) for i in range(4000)]+[(3.,-2+3*i/4000) for i in range(4000)]+[(3-4*i/4000,1.) for i in range(4000)]+[(-1.,1-3*i/4000) for i in range(4001)]),mu0*I)
# motion: step a proton through B (Boris) and measure r, T, pitch, speed
m,q,Bz,v,th=1.67e-27,1.6e-19,.3,4e5,radians(60)
T=2*pi*m/(q*Bz);N=20000;dt=T/N;t=q*Bz*dt/(2*m);s=2*t/(1+t*t);vx,vy,vz=v*sin(th),0.,v*cos(th);x=y=zz=0;ys=[0]
for i in range(N):
    ux=vx+vy*t;uy=vy-vx*t;vx+=uy*s;vy-=ux*s;x+=vx*dt;y+=vy*dt;zz+=vz*dt;ys.append(y)
chk('radius mv sin/qB',(max(ys)-min(ys))/2,m*v*sin(th)/(q*Bz)); chk('pitch',zz,2*pi*m*v*cos(th)/(q*Bz)); chk('speed unchanged',sqrt(vx*vx+vy*vy+vz*vz),v)
print('back at start after one period:',abs(x)<1e-5 and abs(y)<1e-5)
# torque on rectangular coil by summing r x F
l,b,Ic,Bf,al=.1,.05,2.,.2,radians(30); u=(cos(al),sin(al),0); F=Bf*Ic*l
chk('torque NBIA cos(alpha)',2*(b/2*u[0])*F,Bf*Ic*l*b*cos(al))
print('FAILURES',bad)
