from math import *
mu0=4e-7*pi;e=1.6e-19;me=9.1e-31;mp=1.67e-27;c30=cos(radians(30));s60=sin(radians(60))
A={
'flux':.3*.02*cos(radians(60)),'proton':e*2e6*.5*.5,'e10':sqrt(2*me*10*e)/(e*.11),'e450':sqrt(2*450/1.76e11)/1.5e-3,
'period':2*pi*mp/(e*.5),'helix':mp*4e5*s60/(e*.3),'helix2':2*pi*mp*2e5/(e*.3),'selector':3e4/.06,'selector2':me*5e5/(e*.06),
'wire60':.34*10*2*s60,'angle':degrees(asin(4.5e-3/(.9*1.5*.05))),'rod':.05*10/(.2*.5),'float':1.2e-3*10/.6*3.8*.05,'float98':1.2e-3*9.8/.6*3.8*.05,
'spring':.01*9.8/(.4*.6),'maxmin':.4*2*.5,'frame':.25*1*.2,'frame2':.25*2*.2*sqrt(2),'drift':.15*e*5/(1e30*e*2e-6),
'torque':50*.2*2*.005*c30,'work':2*10*.4e-4,'galv':2e-7*30/(100*.2*5e-4),'galv2':(50/60)/(500/650),'cs':100/50,'vs':100/50*10/50,
'hallInSb':.5*.15/(8.75e-3*e*2.5e-3),'hallAl':.13*3.8/(6e28*e*1e-4),'probe':.12*5.5/3,'hyd':1e-7*e*2.2e6/(5.3e-11)**2,'alpha':mu0*(2*e/2)/2,
'coil28n':28/(pi*.08),'coil28':mu0*28/(pi*.08)*4.5/.08,'axis80':mu0*100*5*.36/2,'axis5':mu0*100*5*.01/(2*.0125**1.5),'eighth':.6*sqrt(3),'arc':mu0*4/(.06)*.75,
'wire20':2e-7*20/.05,'mid1':2e-7*4/.05,'mid2':2e-7*20/.05,'sol':mu0*2000*2,'solwire':1e-4/(2*.05)/(mu0*1000),'tor':2e-7*300/.1,'tormu':2e-7*300/.1*2000,
'par':2e-7*6/.1,'third':.1*12/20,'levit':2e-7*2500/.01}
if __name__=='__main__':
    for k,v in A.items(): print(k,f'{v:.5g}')
