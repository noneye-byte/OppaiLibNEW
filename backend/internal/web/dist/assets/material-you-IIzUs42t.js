/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function E(t){return t<0?-1:t===0?0:1}function tt(t,e,n){return(1-n)*t+n*e}function Lt(t,e,n){return n<t?t:n>e?e:n}function ot(t,e,n){return n<t?t:n>e?e:n}function X(t){return t=t%360,t<0&&(t=t+360),t}function lt(t,e){const n=t[0]*e[0][0]+t[1]*e[0][1]+t[2]*e[0][2],r=t[0]*e[1][0]+t[1]*e[1][1]+t[2]*e[1][2],o=t[0]*e[2][0]+t[1]*e[2][1]+t[2]*e[2][2];return[n,r,o]}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ot=[[.41233895,.35762064,.18051042],[.2126,.7152,.0722],[.01932141,.11916382,.95034478]],St=[[3.2413774792388685,-1.5376652402851851,-.49885366846268053],[-.9691452513005321,1.8758853451067872,.04156585616912061],[.05562093689691305,-.20395524564742123,1.0571799111220335]],Et=[95.047,100,108.883];function ft(t,e,n){return(255<<24|(t&255)<<16|(e&255)<<8|n&255)>>>0}function bt(t){const e=W(t[0]),n=W(t[1]),r=W(t[2]);return ft(e,n,r)}function At(t){return t>>16&255}function kt(t){return t>>8&255}function Mt(t){return t&255}function Vt(t,e,n){const r=St,o=r[0][0]*t+r[0][1]*e+r[0][2]*n,i=r[1][0]*t+r[1][1]*e+r[1][2]*n,s=r[2][0]*t+r[2][1]*e+r[2][2]*n,c=W(o),l=W(i),h=W(s);return ft(c,l,h)}function Nt(t){const e=Z(At(t)),n=Z(kt(t)),r=Z(Mt(t));return lt([e,n,r],Ot)}function _t(t){const e=J(t),n=W(e);return ft(n,n,n)}function pt(t){const e=Nt(t)[1];return 116*Ct(e/100)-16}function J(t){return 100*Ut((t+16)/116)}function ht(t){return Ct(t/100)*116-16}function Z(t){const e=t/255;return e<=.040449936?e/12.92*100:Math.pow((e+.055)/1.055,2.4)*100}function W(t){const e=t/100;let n=0;return e<=.0031308?n=e*12.92:n=1.055*Math.pow(e,1/2.4)-.055,Lt(0,255,Math.round(n*255))}function zt(){return Et}function Ct(t){const e=.008856451679035631,n=24389/27;return t>e?Math.pow(t,1/3):(n*t+16)/116}function Ut(t){const e=.008856451679035631,n=24389/27,r=t*t*t;return r>e?r:(116*t-16)/n}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q{static make(e=zt(),n=200/Math.PI*J(50)/100,r=50,o=2,i=!1){const s=e,c=s[0]*.401288+s[1]*.650173+s[2]*-.051461,l=s[0]*-.250268+s[1]*1.204414+s[2]*.045854,h=s[0]*-.002079+s[1]*.048952+s[2]*.953127,f=.8+o/10,g=f>=.9?tt(.59,.69,(f-.9)*10):tt(.525,.59,(f-.8)*10);let b=i?1:f*(1-1/3.6*Math.exp((-n-42)/92));b=b>1?1:b<0?0:b;const M=f,A=[b*(100/c)+1-b,b*(100/l)+1-b,b*(100/h)+1-b],p=1/(5*n+1),C=p*p*p*p,x=1-C,w=C*n+.1*x*x*Math.cbrt(5*n),k=J(r)/e[1],O=1.48+Math.sqrt(k),P=.725/Math.pow(k,.2),B=P,D=[Math.pow(w*A[0]*c/100,.42),Math.pow(w*A[1]*l/100,.42),Math.pow(w*A[2]*h/100,.42)],I=[400*D[0]/(D[0]+27.13),400*D[1]/(D[1]+27.13),400*D[2]/(D[2]+27.13)],L=(2*I[0]+I[1]+.05*I[2])*P;return new q(k,L,P,B,g,M,A,w,Math.pow(w,.25),O)}constructor(e,n,r,o,i,s,c,l,h,f){this.n=e,this.aw=n,this.nbb=r,this.ncb=o,this.c=i,this.nc=s,this.rgbD=c,this.fl=l,this.fLRoot=h,this.z=f}}q.DEFAULT=q.make();/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N{constructor(e,n,r,o,i,s,c,l,h){this.hue=e,this.chroma=n,this.j=r,this.q=o,this.m=i,this.s=s,this.jstar=c,this.astar=l,this.bstar=h}distance(e){const n=this.jstar-e.jstar,r=this.astar-e.astar,o=this.bstar-e.bstar,i=Math.sqrt(n*n+r*r+o*o);return 1.41*Math.pow(i,.63)}static fromInt(e){return N.fromIntInViewingConditions(e,q.DEFAULT)}static fromIntInViewingConditions(e,n){const r=(e&16711680)>>16,o=(e&65280)>>8,i=e&255,s=Z(r),c=Z(o),l=Z(i),h=.41233895*s+.35762064*c+.18051042*l,f=.2126*s+.7152*c+.0722*l,g=.01932141*s+.11916382*c+.95034478*l,b=.401288*h+.650173*f-.051461*g,M=-.250268*h+1.204414*f+.045854*g,A=-.002079*h+.048952*f+.953127*g,p=n.rgbD[0]*b,C=n.rgbD[1]*M,x=n.rgbD[2]*A,w=Math.pow(n.fl*Math.abs(p)/100,.42),k=Math.pow(n.fl*Math.abs(C)/100,.42),O=Math.pow(n.fl*Math.abs(x)/100,.42),P=E(p)*400*w/(w+27.13),B=E(C)*400*k/(k+27.13),D=E(x)*400*O/(O+27.13),I=(11*P+-12*B+D)/11,L=(P+B-2*D)/9,T=(20*P+20*B+21*D)/20,j=(40*P+20*B+D)/20,Y=Math.atan2(L,I)*180/Math.PI,z=Y<0?Y+360:Y>=360?Y-360:Y,et=z*Math.PI/180,rt=j*n.nbb,v=100*Math.pow(rt/n.aw,n.c*n.z),nt=4/n.c*Math.sqrt(v/100)*(n.aw+4)*n.fLRoot,st=z<20.14?z+360:z,it=.25*(Math.cos(st*Math.PI/180+2)+3.8),ut=5e4/13*it*n.nc*n.ncb*Math.sqrt(I*I+L*L)/(T+.305),at=Math.pow(ut,.9)*Math.pow(1.64-Math.pow(.29,n.n),.73),dt=at*Math.sqrt(v/100),gt=dt*n.fLRoot,xt=50*Math.sqrt(at*n.c/(n.aw+4)),It=(1+100*.007)*v/(1+.007*v),yt=1/.0228*Math.log(1+.0228*gt),Bt=yt*Math.cos(et),Rt=yt*Math.sin(et);return new N(z,dt,v,nt,gt,xt,It,Bt,Rt)}static fromJch(e,n,r){return N.fromJchInViewingConditions(e,n,r,q.DEFAULT)}static fromJchInViewingConditions(e,n,r,o){const i=4/o.c*Math.sqrt(e/100)*(o.aw+4)*o.fLRoot,s=n*o.fLRoot,c=n/Math.sqrt(e/100),l=50*Math.sqrt(c*o.c/(o.aw+4)),h=r*Math.PI/180,f=(1+100*.007)*e/(1+.007*e),g=1/.0228*Math.log(1+.0228*s),b=g*Math.cos(h),M=g*Math.sin(h);return new N(r,n,e,i,s,l,f,b,M)}static fromUcs(e,n,r){return N.fromUcsInViewingConditions(e,n,r,q.DEFAULT)}static fromUcsInViewingConditions(e,n,r,o){const i=n,s=r,c=Math.sqrt(i*i+s*s),h=(Math.exp(c*.0228)-1)/.0228/o.fLRoot;let f=Math.atan2(s,i)*(180/Math.PI);f<0&&(f+=360);const g=e/(1-(e-100)*.007);return N.fromJchInViewingConditions(g,h,f,o)}toInt(){return this.viewed(q.DEFAULT)}viewed(e){const n=this.chroma===0||this.j===0?0:this.chroma/Math.sqrt(this.j/100),r=Math.pow(n/Math.pow(1.64-Math.pow(.29,e.n),.73),1/.9),o=this.hue*Math.PI/180,i=.25*(Math.cos(o+2)+3.8),s=e.aw*Math.pow(this.j/100,1/e.c/e.z),c=i*(5e4/13)*e.nc*e.ncb,l=s/e.nbb,h=Math.sin(o),f=Math.cos(o),g=23*(l+.305)*r/(23*c+11*r*f+108*r*h),b=g*f,M=g*h,A=(460*l+451*b+288*M)/1403,p=(460*l-891*b-261*M)/1403,C=(460*l-220*b-6300*M)/1403,x=Math.max(0,27.13*Math.abs(A)/(400-Math.abs(A))),w=E(A)*(100/e.fl)*Math.pow(x,1/.42),k=Math.max(0,27.13*Math.abs(p)/(400-Math.abs(p))),O=E(p)*(100/e.fl)*Math.pow(k,1/.42),P=Math.max(0,27.13*Math.abs(C)/(400-Math.abs(C))),B=E(C)*(100/e.fl)*Math.pow(P,1/.42),D=w/e.rgbD[0],I=O/e.rgbD[1],L=B/e.rgbD[2],T=1.86206786*D-1.01125463*I+.14918677*L,j=.38752654*D+.62144744*I-.00897398*L,H=-.0158415*D-.03412294*I+1.04996444*L;return Vt(T,j,H)}static fromXyzInViewingConditions(e,n,r,o){const i=.401288*e+.650173*n-.051461*r,s=-.250268*e+1.204414*n+.045854*r,c=-.002079*e+.048952*n+.953127*r,l=o.rgbD[0]*i,h=o.rgbD[1]*s,f=o.rgbD[2]*c,g=Math.pow(o.fl*Math.abs(l)/100,.42),b=Math.pow(o.fl*Math.abs(h)/100,.42),M=Math.pow(o.fl*Math.abs(f)/100,.42),A=E(l)*400*g/(g+27.13),p=E(h)*400*b/(b+27.13),C=E(f)*400*M/(M+27.13),x=(11*A+-12*p+C)/11,w=(A+p-2*C)/9,k=(20*A+20*p+21*C)/20,O=(40*A+20*p+C)/20,B=Math.atan2(w,x)*180/Math.PI,D=B<0?B+360:B>=360?B-360:B,I=D*Math.PI/180,L=O*o.nbb,T=100*Math.pow(L/o.aw,o.c*o.z),j=4/o.c*Math.sqrt(T/100)*(o.aw+4)*o.fLRoot,H=D<20.14?D+360:D,Y=1/4*(Math.cos(H*Math.PI/180+2)+3.8),et=5e4/13*Y*o.nc*o.ncb*Math.sqrt(x*x+w*w)/(k+.305),rt=Math.pow(et,.9)*Math.pow(1.64-Math.pow(.29,o.n),.73),v=rt*Math.sqrt(T/100),nt=v*o.fLRoot,st=50*Math.sqrt(rt*o.c/(o.aw+4)),it=(1+100*.007)*T/(1+.007*T),ct=Math.log(1+.0228*nt)/.0228,ut=ct*Math.cos(I),at=ct*Math.sin(I);return new N(D,v,T,j,nt,st,it,ut,at)}xyzInViewingConditions(e){const n=this.chroma===0||this.j===0?0:this.chroma/Math.sqrt(this.j/100),r=Math.pow(n/Math.pow(1.64-Math.pow(.29,e.n),.73),1/.9),o=this.hue*Math.PI/180,i=.25*(Math.cos(o+2)+3.8),s=e.aw*Math.pow(this.j/100,1/e.c/e.z),c=i*(5e4/13)*e.nc*e.ncb,l=s/e.nbb,h=Math.sin(o),f=Math.cos(o),g=23*(l+.305)*r/(23*c+11*r*f+108*r*h),b=g*f,M=g*h,A=(460*l+451*b+288*M)/1403,p=(460*l-891*b-261*M)/1403,C=(460*l-220*b-6300*M)/1403,x=Math.max(0,27.13*Math.abs(A)/(400-Math.abs(A))),w=E(A)*(100/e.fl)*Math.pow(x,1/.42),k=Math.max(0,27.13*Math.abs(p)/(400-Math.abs(p))),O=E(p)*(100/e.fl)*Math.pow(k,1/.42),P=Math.max(0,27.13*Math.abs(C)/(400-Math.abs(C))),B=E(C)*(100/e.fl)*Math.pow(P,1/.42),D=w/e.rgbD[0],I=O/e.rgbD[1],L=B/e.rgbD[2],T=1.86206786*D-1.01125463*I+.14918677*L,j=.38752654*D+.62144744*I-.00897398*L,H=-.0158415*D-.03412294*I+1.04996444*L;return[T,j,H]}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m{static sanitizeRadians(e){return(e+Math.PI*8)%(Math.PI*2)}static trueDelinearized(e){const n=e/100;let r=0;return n<=.0031308?r=n*12.92:r=1.055*Math.pow(n,1/2.4)-.055,r*255}static chromaticAdaptation(e){const n=Math.pow(Math.abs(e),.42);return E(e)*400*n/(n+27.13)}static hueOf(e){const n=lt(e,m.SCALED_DISCOUNT_FROM_LINRGB),r=m.chromaticAdaptation(n[0]),o=m.chromaticAdaptation(n[1]),i=m.chromaticAdaptation(n[2]),s=(11*r+-12*o+i)/11,c=(r+o-2*i)/9;return Math.atan2(c,s)}static areInCyclicOrder(e,n,r){const o=m.sanitizeRadians(n-e),i=m.sanitizeRadians(r-e);return o<i}static intercept(e,n,r){return(n-e)/(r-e)}static lerpPoint(e,n,r){return[e[0]+(r[0]-e[0])*n,e[1]+(r[1]-e[1])*n,e[2]+(r[2]-e[2])*n]}static setCoordinate(e,n,r,o){const i=m.intercept(e[o],n,r[o]);return m.lerpPoint(e,i,r)}static isBounded(e){return 0<=e&&e<=100}static nthVertex(e,n){const r=m.Y_FROM_LINRGB[0],o=m.Y_FROM_LINRGB[1],i=m.Y_FROM_LINRGB[2],s=n%4<=1?0:100,c=n%2===0?0:100;if(n<4){const l=s,h=c,f=(e-l*o-h*i)/r;return m.isBounded(f)?[f,l,h]:[-1,-1,-1]}else if(n<8){const l=s,h=c,f=(e-h*r-l*i)/o;return m.isBounded(f)?[h,f,l]:[-1,-1,-1]}else{const l=s,h=c,f=(e-l*r-h*o)/i;return m.isBounded(f)?[l,h,f]:[-1,-1,-1]}}static bisectToSegment(e,n){let r=[-1,-1,-1],o=r,i=0,s=0,c=!1,l=!0;for(let h=0;h<12;h++){const f=m.nthVertex(e,h);if(f[0]<0)continue;const g=m.hueOf(f);if(!c){r=f,o=f,i=g,s=g,c=!0;continue}(l||m.areInCyclicOrder(i,g,s))&&(l=!1,m.areInCyclicOrder(i,n,g)?(o=f,s=g):(r=f,i=g))}return[r,o]}static midpoint(e,n){return[(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2]}static criticalPlaneBelow(e){return Math.floor(e-.5)}static criticalPlaneAbove(e){return Math.ceil(e-.5)}static bisectToLimit(e,n){const r=m.bisectToSegment(e,n);let o=r[0],i=m.hueOf(o),s=r[1];for(let c=0;c<3;c++)if(o[c]!==s[c]){let l=-1,h=255;o[c]<s[c]?(l=m.criticalPlaneBelow(m.trueDelinearized(o[c])),h=m.criticalPlaneAbove(m.trueDelinearized(s[c]))):(l=m.criticalPlaneAbove(m.trueDelinearized(o[c])),h=m.criticalPlaneBelow(m.trueDelinearized(s[c])));for(let f=0;f<8&&!(Math.abs(h-l)<=1);f++){const g=Math.floor((l+h)/2),b=m.CRITICAL_PLANES[g],M=m.setCoordinate(o,b,s,c),A=m.hueOf(M);m.areInCyclicOrder(i,n,A)?(s=M,h=g):(o=M,i=A,l=g)}}return m.midpoint(o,s)}static inverseChromaticAdaptation(e){const n=Math.abs(e),r=Math.max(0,27.13*n/(400-n));return E(e)*Math.pow(r,1/.42)}static findResultByJ(e,n,r){let o=Math.sqrt(r)*11;const i=q.DEFAULT,s=1/Math.pow(1.64-Math.pow(.29,i.n),.73),l=.25*(Math.cos(e+2)+3.8)*(5e4/13)*i.nc*i.ncb,h=Math.sin(e),f=Math.cos(e);for(let g=0;g<5;g++){const b=o/100,M=n===0||o===0?0:n/Math.sqrt(b),A=Math.pow(M*s,1/.9),C=i.aw*Math.pow(b,1/i.c/i.z)/i.nbb,x=23*(C+.305)*A/(23*l+11*A*f+108*A*h),w=x*f,k=x*h,O=(460*C+451*w+288*k)/1403,P=(460*C-891*w-261*k)/1403,B=(460*C-220*w-6300*k)/1403,D=m.inverseChromaticAdaptation(O),I=m.inverseChromaticAdaptation(P),L=m.inverseChromaticAdaptation(B),T=lt([D,I,L],m.LINRGB_FROM_SCALED_DISCOUNT);if(T[0]<0||T[1]<0||T[2]<0)return 0;const j=m.Y_FROM_LINRGB[0],H=m.Y_FROM_LINRGB[1],Y=m.Y_FROM_LINRGB[2],z=j*T[0]+H*T[1]+Y*T[2];if(z<=0)return 0;if(g===4||Math.abs(z-r)<.002)return T[0]>100.01||T[1]>100.01||T[2]>100.01?0:bt(T);o=o-(z-r)*o/(2*z)}return 0}static solveToInt(e,n,r){if(n<1e-4||r<1e-4||r>99.9999)return _t(r);e=X(e);const o=e/180*Math.PI,i=J(r),s=m.findResultByJ(o,n,i);if(s!==0)return s;const c=m.bisectToLimit(i,o);return bt(c)}static solveToCam(e,n,r){return N.fromInt(m.solveToInt(e,n,r))}}m.SCALED_DISCOUNT_FROM_LINRGB=[[.001200833568784504,.002389694492170889,.0002795742885861124],[.0005891086651375999,.0029785502573438758,.0003270666104008398],[.00010146692491640572,.0005364214359186694,.0032979401770712076]];m.LINRGB_FROM_SCALED_DISCOUNT=[[1373.2198709594231,-1100.4251190754821,-7.278681089101213],[-271.815969077903,559.6580465940733,-32.46047482791194],[1.9622899599665666,-57.173814538844006,308.7233197812385]];m.Y_FROM_LINRGB=[.2126,.7152,.0722];m.CRITICAL_PLANES=[.015176349177441876,.045529047532325624,.07588174588720938,.10623444424209313,.13658714259697685,.16693984095186062,.19729253930674434,.2276452376616281,.2579979360165119,.28835063437139563,.3188300904430532,.350925934958123,.3848314933096426,.42057480301049466,.458183274052838,.4976837250274023,.5391024159806381,.5824650784040898,.6277969426914107,.6751227633498623,.7244668422128921,.775853049866786,.829304845476233,.8848452951698498,.942497089126609,1.0022825574869039,1.0642236851973577,1.1283421258858297,1.1946592148522128,1.2631959812511864,1.3339731595349034,1.407011200216447,1.4823302800086415,1.5599503113873272,1.6398909516233677,1.7221716113234105,1.8068114625156377,1.8938294463134073,1.9832442801866852,2.075074464868551,2.1693382909216234,2.2660538449872063,2.36523901573795,2.4669114995532007,2.5710888059345764,2.6777882626779785,2.7870270208169257,2.898822059350997,3.0131901897720907,3.1301480604002863,3.2497121605402226,3.3718988244681087,3.4967242352587946,3.624204428461639,3.754355295633311,3.887192587735158,4.022731918402185,4.160988767090289,4.301978482107941,4.445716283538092,4.592217266055746,4.741496401646282,4.893568542229298,5.048448422192488,5.20615066083972,5.3666897647573375,5.5300801301023865,5.696336044816294,5.865471690767354,6.037501145825082,6.212438385869475,6.390297286737924,6.571091626112461,6.7548350853498045,6.941541251256611,7.131223617812143,7.323895587840543,7.5195704746346665,7.7182615035334345,7.919981813454504,8.124744458384042,8.332562408825165,8.543448553206703,8.757415699253682,8.974476575321063,9.194643831691977,9.417930041841839,9.644347703669503,9.873909240696694,10.106627003236781,10.342513269534024,10.58158024687427,10.8238400726681,11.069304815507364,11.317986476196008,11.569896988756009,11.825048221409341,12.083451977536606,12.345119996613247,12.610063955123938,12.878295467455942,13.149826086772048,13.42466730586372,13.702830557985108,13.984327217668513,14.269168601521828,14.55736596900856,14.848930523210871,15.143873411576273,15.44220572664832,15.743938506781891,16.04908273684337,16.35764934889634,16.66964922287304,16.985093187232053,17.30399201960269,17.62635644741625,17.95219714852476,18.281524751807332,18.614349837764564,18.95068293910138,19.290534541298456,19.633915083172692,19.98083495742689,20.331304511189067,20.685334046541502,21.042933821039977,21.404114048223256,21.76888489811322,22.137256497705877,22.50923893145328,22.884842241736916,23.264076429332462,23.6469514538663,24.033477234264016,24.42366364919083,24.817520537484558,25.21505769858089,25.61628489293138,26.021211842414342,26.429848230738664,26.842203703840827,27.258287870275353,27.678110301598522,28.10168053274597,28.529008062403893,28.96010235337422,29.39497283293396,29.83362889318845,30.276079891419332,30.722335150426627,31.172403958865512,31.62629557157785,32.08401920991837,32.54558406207592,33.010999283389665,33.4802739966603,33.953417292456834,34.430438229418264,34.911345834551085,35.39614910352207,35.88485700094671,36.37747846067349,36.87402238606382,37.37449765026789,37.87891309649659,38.38727753828926,38.89959975977785,39.41588851594697,39.93615253289054,40.460400508064545,40.98864111053629,41.520882981230194,42.05713473317016,42.597404951718396,43.141702194811224,43.6900349931913,44.24241185063697,44.798841244188324,45.35933162437017,45.92389141541209,46.49252901546552,47.065252796817916,47.64207110610409,48.22299226451468,48.808024568002054,49.3971762874833,49.9904556690408,50.587870934119984,51.189430279724725,51.79514187861014,52.40501387947288,53.0190544071392,53.637271562750364,54.259673423945976,54.88626804504493,55.517063457223934,56.15206766869424,56.79128866487574,57.43473440856916,58.08241284012621,58.734331877617365,59.39049941699807,60.05092333227251,60.715611475655585,61.38457167773311,62.057811747619894,62.7353394731159,63.417162620860914,64.10328893648692,64.79372614476921,65.48848194977529,66.18756403501224,66.89098006357258,67.59873767827808,68.31084450182222,69.02730813691093,69.74813616640164,70.47333615344107,71.20291564160104,71.93688215501312,72.67524319850172,73.41800625771542,74.16517879925733,74.9167682708136,75.67278210128072,76.43322770089146,77.1981124613393,77.96744375590167,78.74122893956174,79.51947534912904,80.30219030335869,81.08938110306934,81.88105503125999,82.67721935322541,83.4778813166706,84.28304815182372,85.09272707154808,85.90692527145302,86.72564993000343,87.54890820862819,88.3767072518277,89.2090541872801,90.04595612594655,90.88742016217518,91.73345337380438,92.58406282226491,93.43925555268066,94.29903859396902,95.16341895893969,96.03240364439274,96.9059996312159,97.78421388448044,98.6670533535366,99.55452497210776];/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class S{static from(e,n,r){return new S(m.solveToInt(e,n,r))}static fromInt(e){return new S(e)}toInt(){return this.argb}get hue(){return this.internalHue}set hue(e){this.setInternalState(m.solveToInt(e,this.internalChroma,this.internalTone))}get chroma(){return this.internalChroma}set chroma(e){this.setInternalState(m.solveToInt(this.internalHue,e,this.internalTone))}get tone(){return this.internalTone}set tone(e){this.setInternalState(m.solveToInt(this.internalHue,this.internalChroma,e))}constructor(e){this.argb=e;const n=N.fromInt(e);this.internalHue=n.hue,this.internalChroma=n.chroma,this.internalTone=pt(e),this.argb=e}setInternalState(e){const n=N.fromInt(e);this.internalHue=n.hue,this.internalChroma=n.chroma,this.internalTone=pt(e),this.argb=e}inViewingConditions(e){const r=N.fromInt(this.toInt()).xyzInViewingConditions(e),o=N.fromXyzInViewingConditions(r[0],r[1],r[2],q.make());return S.from(o.hue,o.chroma,ht(r[1]))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R{static ratioOfTones(e,n){return e=ot(0,100,e),n=ot(0,100,n),R.ratioOfYs(J(e),J(n))}static ratioOfYs(e,n){const r=e>n?e:n,o=r===n?e:n;return(r+5)/(o+5)}static lighter(e,n){if(e<0||e>100)return-1;const r=J(e),o=n*(r+5)-5,i=R.ratioOfYs(o,r),s=Math.abs(i-n);if(i<n&&s>.04)return-1;const c=ht(o)+.4;return c<0||c>100?-1:c}static darker(e,n){if(e<0||e>100)return-1;const r=J(e),o=(r+5)/n-5,i=R.ratioOfYs(r,o),s=Math.abs(i-n);if(i<n&&s>.04)return-1;const c=ht(o)-.4;return c<0||c>100?-1:c}static lighterUnsafe(e,n){const r=R.lighter(e,n);return r<0?100:r}static darkerUnsafe(e,n){const r=R.darker(e,n);return r<0?0:r}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mt{static isDisliked(e){const n=Math.round(e.hue)>=90&&Math.round(e.hue)<=111,r=Math.round(e.chroma)>16,o=Math.round(e.tone)<65;return n&&r&&o}static fixIfDisliked(e){return mt.isDisliked(e)?S.from(e.hue,e.chroma,70):e}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u{static fromPalette(e){return new u(e.name??"",e.palette,e.tone,e.isBackground??!1,e.background,e.secondBackground,e.contrastCurve,e.toneDeltaPair)}constructor(e,n,r,o,i,s,c,l){if(this.name=e,this.palette=n,this.tone=r,this.isBackground=o,this.background=i,this.secondBackground=s,this.contrastCurve=c,this.toneDeltaPair=l,this.hctCache=new Map,!i&&s)throw new Error(`Color ${e} has secondBackgrounddefined, but background is not defined.`);if(!i&&c)throw new Error(`Color ${e} has contrastCurvedefined, but background is not defined.`);if(i&&!c)throw new Error(`Color ${e} has backgrounddefined, but contrastCurve is not defined.`)}getArgb(e){return this.getHct(e).toInt()}getHct(e){const n=this.hctCache.get(e);if(n!=null)return n;const r=this.getTone(e),o=this.palette(e).getHct(r);return this.hctCache.size>4&&this.hctCache.clear(),this.hctCache.set(e,o),o}getTone(e){const n=e.contrastLevel<0;if(this.toneDeltaPair){const r=this.toneDeltaPair(e),o=r.roleA,i=r.roleB,s=r.delta,c=r.polarity,l=r.stayTogether,f=this.background(e).getTone(e),g=c==="nearer"||c==="lighter"&&!e.isDark||c==="darker"&&e.isDark,b=g?o:i,M=g?i:o,A=this.name===b.name,p=e.isDark?1:-1,C=b.contrastCurve.get(e.contrastLevel),x=M.contrastCurve.get(e.contrastLevel),w=b.tone(e);let k=R.ratioOfTones(f,w)>=C?w:u.foregroundTone(f,C);const O=M.tone(e);let P=R.ratioOfTones(f,O)>=x?O:u.foregroundTone(f,x);return n&&(k=u.foregroundTone(f,C),P=u.foregroundTone(f,x)),(P-k)*p>=s||(P=ot(0,100,k+s*p),(P-k)*p>=s||(k=ot(0,100,P-s*p))),50<=k&&k<60?p>0?(k=60,P=Math.max(P,k+s*p)):(k=49,P=Math.min(P,k+s*p)):50<=P&&P<60&&(l?p>0?(k=60,P=Math.max(P,k+s*p)):(k=49,P=Math.min(P,k+s*p)):p>0?P=60:P=49),A?k:P}else{let r=this.tone(e);if(this.background==null)return r;const o=this.background(e).getTone(e),i=this.contrastCurve.get(e.contrastLevel);if(R.ratioOfTones(o,r)>=i||(r=u.foregroundTone(o,i)),n&&(r=u.foregroundTone(o,i)),this.isBackground&&50<=r&&r<60&&(R.ratioOfTones(49,o)>=i?r=49:r=60),this.secondBackground){const[s,c]=[this.background,this.secondBackground],[l,h]=[s(e).getTone(e),c(e).getTone(e)],[f,g]=[Math.max(l,h),Math.min(l,h)];if(R.ratioOfTones(f,r)>=i&&R.ratioOfTones(g,r)>=i)return r;const b=R.lighter(f,i),M=R.darker(g,i),A=[];return b!==-1&&A.push(b),M!==-1&&A.push(M),u.tonePrefersLightForeground(l)||u.tonePrefersLightForeground(h)?b<0?100:b:A.length===1?A[0]:M<0?0:M}return r}}static foregroundTone(e,n){const r=R.lighterUnsafe(e,n),o=R.darkerUnsafe(e,n),i=R.ratioOfTones(r,e),s=R.ratioOfTones(o,e);if(u.tonePrefersLightForeground(e)){const l=Math.abs(i-s)<.1&&i<n&&s<n;return i>=n||i>=s||l?r:o}else return s>=n||s>=i?o:r}static tonePrefersLightForeground(e){return Math.round(e)<60}static toneAllowsLightForeground(e){return Math.round(e)<=49}static enableLightForeground(e){return u.tonePrefersLightForeground(e)&&!u.toneAllowsLightForeground(e)?49:e}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y{static fromInt(e){const n=S.fromInt(e);return y.fromHct(n)}static fromHct(e){return new y(e.hue,e.chroma,e)}static fromHueAndChroma(e,n){const r=new Yt(e,n).create();return new y(e,n,r)}constructor(e,n,r){this.hue=e,this.chroma=n,this.keyColor=r,this.cache=new Map}tone(e){let n=this.cache.get(e);return n===void 0&&(n=S.from(this.hue,this.chroma,e).toInt(),this.cache.set(e,n)),n}getHct(e){return S.fromInt(this.tone(e))}}class Yt{constructor(e,n){this.hue=e,this.requestedChroma=n,this.chromaCache=new Map,this.maxChromaValue=200}create(){let o=0,i=100;for(;o<i;){const s=Math.floor((o+i)/2),c=this.maxChroma(s)<this.maxChroma(s+1);if(this.maxChroma(s)>=this.requestedChroma-.01)if(Math.abs(o-50)<Math.abs(i-50))i=s;else{if(o===s)return S.from(this.hue,this.requestedChroma,o);o=s}else c?o=s+1:i=s}return S.from(this.hue,this.requestedChroma,o)}maxChroma(e){if(this.chromaCache.has(e))return this.chromaCache.get(e);const n=S.from(this.hue,this.maxChromaValue,e).chroma;return this.chromaCache.set(e,n),n}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class d{constructor(e,n,r,o){this.low=e,this.normal=n,this.medium=r,this.high=o}get(e){return e<=-1?this.low:e<0?tt(this.low,this.normal,(e- -1)/1):e<.5?tt(this.normal,this.medium,(e-0)/.5):e<1?tt(this.medium,this.high,(e-.5)/.5):this.high}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V{constructor(e,n,r,o,i){this.roleA=e,this.roleB=n,this.delta=r,this.polarity=o,this.stayTogether=i}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _;(function(t){t[t.MONOCHROME=0]="MONOCHROME",t[t.NEUTRAL=1]="NEUTRAL",t[t.TONAL_SPOT=2]="TONAL_SPOT",t[t.VIBRANT=3]="VIBRANT",t[t.EXPRESSIVE=4]="EXPRESSIVE",t[t.FIDELITY=5]="FIDELITY",t[t.CONTENT=6]="CONTENT",t[t.RAINBOW=7]="RAINBOW",t[t.FRUIT_SALAD=8]="FRUIT_SALAD"})(_||(_={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Q(t){return t.variant===_.FIDELITY||t.variant===_.CONTENT}function F(t){return t.variant===_.MONOCHROME}function qt(t,e,n,r){let o=n,i=S.from(t,e,n);if(i.chroma<e){let s=i.chroma;for(;i.chroma<e;){o+=r?-1:1;const c=S.from(t,e,o);if(s>c.chroma||Math.abs(c.chroma-e)<.4)break;const l=Math.abs(c.chroma-e),h=Math.abs(i.chroma-e);l<h&&(i=c),s=Math.max(s,c.chroma)}}return o}class a{static highestSurface(e){return e.isDark?a.surfaceBright:a.surfaceDim}}a.contentAccentToneDelta=15;a.primaryPaletteKeyColor=u.fromPalette({name:"primary_palette_key_color",palette:t=>t.primaryPalette,tone:t=>t.primaryPalette.keyColor.tone});a.secondaryPaletteKeyColor=u.fromPalette({name:"secondary_palette_key_color",palette:t=>t.secondaryPalette,tone:t=>t.secondaryPalette.keyColor.tone});a.tertiaryPaletteKeyColor=u.fromPalette({name:"tertiary_palette_key_color",palette:t=>t.tertiaryPalette,tone:t=>t.tertiaryPalette.keyColor.tone});a.neutralPaletteKeyColor=u.fromPalette({name:"neutral_palette_key_color",palette:t=>t.neutralPalette,tone:t=>t.neutralPalette.keyColor.tone});a.neutralVariantPaletteKeyColor=u.fromPalette({name:"neutral_variant_palette_key_color",palette:t=>t.neutralVariantPalette,tone:t=>t.neutralVariantPalette.keyColor.tone});a.background=u.fromPalette({name:"background",palette:t=>t.neutralPalette,tone:t=>t.isDark?6:98,isBackground:!0});a.onBackground=u.fromPalette({name:"on_background",palette:t=>t.neutralPalette,tone:t=>t.isDark?90:10,background:t=>a.background,contrastCurve:new d(3,3,4.5,7)});a.surface=u.fromPalette({name:"surface",palette:t=>t.neutralPalette,tone:t=>t.isDark?6:98,isBackground:!0});a.surfaceDim=u.fromPalette({name:"surface_dim",palette:t=>t.neutralPalette,tone:t=>t.isDark?6:new d(87,87,80,75).get(t.contrastLevel),isBackground:!0});a.surfaceBright=u.fromPalette({name:"surface_bright",palette:t=>t.neutralPalette,tone:t=>t.isDark?new d(24,24,29,34).get(t.contrastLevel):98,isBackground:!0});a.surfaceContainerLowest=u.fromPalette({name:"surface_container_lowest",palette:t=>t.neutralPalette,tone:t=>t.isDark?new d(4,4,2,0).get(t.contrastLevel):100,isBackground:!0});a.surfaceContainerLow=u.fromPalette({name:"surface_container_low",palette:t=>t.neutralPalette,tone:t=>t.isDark?new d(10,10,11,12).get(t.contrastLevel):new d(96,96,96,95).get(t.contrastLevel),isBackground:!0});a.surfaceContainer=u.fromPalette({name:"surface_container",palette:t=>t.neutralPalette,tone:t=>t.isDark?new d(12,12,16,20).get(t.contrastLevel):new d(94,94,92,90).get(t.contrastLevel),isBackground:!0});a.surfaceContainerHigh=u.fromPalette({name:"surface_container_high",palette:t=>t.neutralPalette,tone:t=>t.isDark?new d(17,17,21,25).get(t.contrastLevel):new d(92,92,88,85).get(t.contrastLevel),isBackground:!0});a.surfaceContainerHighest=u.fromPalette({name:"surface_container_highest",palette:t=>t.neutralPalette,tone:t=>t.isDark?new d(22,22,26,30).get(t.contrastLevel):new d(90,90,84,80).get(t.contrastLevel),isBackground:!0});a.onSurface=u.fromPalette({name:"on_surface",palette:t=>t.neutralPalette,tone:t=>t.isDark?90:10,background:t=>a.highestSurface(t),contrastCurve:new d(4.5,7,11,21)});a.surfaceVariant=u.fromPalette({name:"surface_variant",palette:t=>t.neutralVariantPalette,tone:t=>t.isDark?30:90,isBackground:!0});a.onSurfaceVariant=u.fromPalette({name:"on_surface_variant",palette:t=>t.neutralVariantPalette,tone:t=>t.isDark?80:30,background:t=>a.highestSurface(t),contrastCurve:new d(3,4.5,7,11)});a.inverseSurface=u.fromPalette({name:"inverse_surface",palette:t=>t.neutralPalette,tone:t=>t.isDark?90:20});a.inverseOnSurface=u.fromPalette({name:"inverse_on_surface",palette:t=>t.neutralPalette,tone:t=>t.isDark?20:95,background:t=>a.inverseSurface,contrastCurve:new d(4.5,7,11,21)});a.outline=u.fromPalette({name:"outline",palette:t=>t.neutralVariantPalette,tone:t=>t.isDark?60:50,background:t=>a.highestSurface(t),contrastCurve:new d(1.5,3,4.5,7)});a.outlineVariant=u.fromPalette({name:"outline_variant",palette:t=>t.neutralVariantPalette,tone:t=>t.isDark?30:80,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5)});a.shadow=u.fromPalette({name:"shadow",palette:t=>t.neutralPalette,tone:t=>0});a.scrim=u.fromPalette({name:"scrim",palette:t=>t.neutralPalette,tone:t=>0});a.surfaceTint=u.fromPalette({name:"surface_tint",palette:t=>t.primaryPalette,tone:t=>t.isDark?80:40,isBackground:!0});a.primary=u.fromPalette({name:"primary",palette:t=>t.primaryPalette,tone:t=>F(t)?t.isDark?100:0:t.isDark?80:40,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(3,4.5,7,7),toneDeltaPair:t=>new V(a.primaryContainer,a.primary,10,"nearer",!1)});a.onPrimary=u.fromPalette({name:"on_primary",palette:t=>t.primaryPalette,tone:t=>F(t)?t.isDark?10:90:t.isDark?20:100,background:t=>a.primary,contrastCurve:new d(4.5,7,11,21)});a.primaryContainer=u.fromPalette({name:"primary_container",palette:t=>t.primaryPalette,tone:t=>Q(t)?t.sourceColorHct.tone:F(t)?t.isDark?85:25:t.isDark?30:90,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.primaryContainer,a.primary,10,"nearer",!1)});a.onPrimaryContainer=u.fromPalette({name:"on_primary_container",palette:t=>t.primaryPalette,tone:t=>Q(t)?u.foregroundTone(a.primaryContainer.tone(t),4.5):F(t)?t.isDark?0:100:t.isDark?90:30,background:t=>a.primaryContainer,contrastCurve:new d(3,4.5,7,11)});a.inversePrimary=u.fromPalette({name:"inverse_primary",palette:t=>t.primaryPalette,tone:t=>t.isDark?40:80,background:t=>a.inverseSurface,contrastCurve:new d(3,4.5,7,7)});a.secondary=u.fromPalette({name:"secondary",palette:t=>t.secondaryPalette,tone:t=>t.isDark?80:40,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(3,4.5,7,7),toneDeltaPair:t=>new V(a.secondaryContainer,a.secondary,10,"nearer",!1)});a.onSecondary=u.fromPalette({name:"on_secondary",palette:t=>t.secondaryPalette,tone:t=>F(t)?t.isDark?10:100:t.isDark?20:100,background:t=>a.secondary,contrastCurve:new d(4.5,7,11,21)});a.secondaryContainer=u.fromPalette({name:"secondary_container",palette:t=>t.secondaryPalette,tone:t=>{const e=t.isDark?30:90;return F(t)?t.isDark?30:85:Q(t)?qt(t.secondaryPalette.hue,t.secondaryPalette.chroma,e,!t.isDark):e},isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.secondaryContainer,a.secondary,10,"nearer",!1)});a.onSecondaryContainer=u.fromPalette({name:"on_secondary_container",palette:t=>t.secondaryPalette,tone:t=>F(t)?t.isDark?90:10:Q(t)?u.foregroundTone(a.secondaryContainer.tone(t),4.5):t.isDark?90:30,background:t=>a.secondaryContainer,contrastCurve:new d(3,4.5,7,11)});a.tertiary=u.fromPalette({name:"tertiary",palette:t=>t.tertiaryPalette,tone:t=>F(t)?t.isDark?90:25:t.isDark?80:40,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(3,4.5,7,7),toneDeltaPair:t=>new V(a.tertiaryContainer,a.tertiary,10,"nearer",!1)});a.onTertiary=u.fromPalette({name:"on_tertiary",palette:t=>t.tertiaryPalette,tone:t=>F(t)?t.isDark?10:90:t.isDark?20:100,background:t=>a.tertiary,contrastCurve:new d(4.5,7,11,21)});a.tertiaryContainer=u.fromPalette({name:"tertiary_container",palette:t=>t.tertiaryPalette,tone:t=>{if(F(t))return t.isDark?60:49;if(!Q(t))return t.isDark?30:90;const e=t.tertiaryPalette.getHct(t.sourceColorHct.tone);return mt.fixIfDisliked(e).tone},isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.tertiaryContainer,a.tertiary,10,"nearer",!1)});a.onTertiaryContainer=u.fromPalette({name:"on_tertiary_container",palette:t=>t.tertiaryPalette,tone:t=>F(t)?t.isDark?0:100:Q(t)?u.foregroundTone(a.tertiaryContainer.tone(t),4.5):t.isDark?90:30,background:t=>a.tertiaryContainer,contrastCurve:new d(3,4.5,7,11)});a.error=u.fromPalette({name:"error",palette:t=>t.errorPalette,tone:t=>t.isDark?80:40,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(3,4.5,7,7),toneDeltaPair:t=>new V(a.errorContainer,a.error,10,"nearer",!1)});a.onError=u.fromPalette({name:"on_error",palette:t=>t.errorPalette,tone:t=>t.isDark?20:100,background:t=>a.error,contrastCurve:new d(4.5,7,11,21)});a.errorContainer=u.fromPalette({name:"error_container",palette:t=>t.errorPalette,tone:t=>t.isDark?30:90,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.errorContainer,a.error,10,"nearer",!1)});a.onErrorContainer=u.fromPalette({name:"on_error_container",palette:t=>t.errorPalette,tone:t=>F(t)?t.isDark?90:10:t.isDark?90:30,background:t=>a.errorContainer,contrastCurve:new d(3,4.5,7,11)});a.primaryFixed=u.fromPalette({name:"primary_fixed",palette:t=>t.primaryPalette,tone:t=>F(t)?40:90,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.primaryFixed,a.primaryFixedDim,10,"lighter",!0)});a.primaryFixedDim=u.fromPalette({name:"primary_fixed_dim",palette:t=>t.primaryPalette,tone:t=>F(t)?30:80,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.primaryFixed,a.primaryFixedDim,10,"lighter",!0)});a.onPrimaryFixed=u.fromPalette({name:"on_primary_fixed",palette:t=>t.primaryPalette,tone:t=>F(t)?100:10,background:t=>a.primaryFixedDim,secondBackground:t=>a.primaryFixed,contrastCurve:new d(4.5,7,11,21)});a.onPrimaryFixedVariant=u.fromPalette({name:"on_primary_fixed_variant",palette:t=>t.primaryPalette,tone:t=>F(t)?90:30,background:t=>a.primaryFixedDim,secondBackground:t=>a.primaryFixed,contrastCurve:new d(3,4.5,7,11)});a.secondaryFixed=u.fromPalette({name:"secondary_fixed",palette:t=>t.secondaryPalette,tone:t=>F(t)?80:90,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.secondaryFixed,a.secondaryFixedDim,10,"lighter",!0)});a.secondaryFixedDim=u.fromPalette({name:"secondary_fixed_dim",palette:t=>t.secondaryPalette,tone:t=>F(t)?70:80,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.secondaryFixed,a.secondaryFixedDim,10,"lighter",!0)});a.onSecondaryFixed=u.fromPalette({name:"on_secondary_fixed",palette:t=>t.secondaryPalette,tone:t=>10,background:t=>a.secondaryFixedDim,secondBackground:t=>a.secondaryFixed,contrastCurve:new d(4.5,7,11,21)});a.onSecondaryFixedVariant=u.fromPalette({name:"on_secondary_fixed_variant",palette:t=>t.secondaryPalette,tone:t=>F(t)?25:30,background:t=>a.secondaryFixedDim,secondBackground:t=>a.secondaryFixed,contrastCurve:new d(3,4.5,7,11)});a.tertiaryFixed=u.fromPalette({name:"tertiary_fixed",palette:t=>t.tertiaryPalette,tone:t=>F(t)?40:90,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.tertiaryFixed,a.tertiaryFixedDim,10,"lighter",!0)});a.tertiaryFixedDim=u.fromPalette({name:"tertiary_fixed_dim",palette:t=>t.tertiaryPalette,tone:t=>F(t)?30:80,isBackground:!0,background:t=>a.highestSurface(t),contrastCurve:new d(1,1,3,4.5),toneDeltaPair:t=>new V(a.tertiaryFixed,a.tertiaryFixedDim,10,"lighter",!0)});a.onTertiaryFixed=u.fromPalette({name:"on_tertiary_fixed",palette:t=>t.tertiaryPalette,tone:t=>F(t)?100:10,background:t=>a.tertiaryFixedDim,secondBackground:t=>a.tertiaryFixed,contrastCurve:new d(4.5,7,11,21)});a.onTertiaryFixedVariant=u.fromPalette({name:"on_tertiary_fixed_variant",palette:t=>t.tertiaryPalette,tone:t=>F(t)?90:30,background:t=>a.tertiaryFixedDim,secondBackground:t=>a.tertiaryFixed,contrastCurve:new d(3,4.5,7,11)});/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{constructor(e){this.sourceColorArgb=e.sourceColorArgb,this.variant=e.variant,this.contrastLevel=e.contrastLevel,this.isDark=e.isDark,this.sourceColorHct=S.fromInt(e.sourceColorArgb),this.primaryPalette=e.primaryPalette,this.secondaryPalette=e.secondaryPalette,this.tertiaryPalette=e.tertiaryPalette,this.neutralPalette=e.neutralPalette,this.neutralVariantPalette=e.neutralVariantPalette,this.errorPalette=y.fromHueAndChroma(25,84)}static getRotatedHue(e,n,r){const o=e.hue;if(n.length!==r.length)throw new Error(`mismatch between hue length ${n.length} & rotations ${r.length}`);if(r.length===1)return X(e.hue+r[0]);const i=n.length;for(let s=0;s<=i-2;s++){const c=n[s],l=n[s+1];if(c<o&&o<l)return X(o+r[s])}return o}getArgb(e){return e.getArgb(this)}getHct(e){return e.getHct(this)}get primaryPaletteKeyColor(){return this.getArgb(a.primaryPaletteKeyColor)}get secondaryPaletteKeyColor(){return this.getArgb(a.secondaryPaletteKeyColor)}get tertiaryPaletteKeyColor(){return this.getArgb(a.tertiaryPaletteKeyColor)}get neutralPaletteKeyColor(){return this.getArgb(a.neutralPaletteKeyColor)}get neutralVariantPaletteKeyColor(){return this.getArgb(a.neutralVariantPaletteKeyColor)}get background(){return this.getArgb(a.background)}get onBackground(){return this.getArgb(a.onBackground)}get surface(){return this.getArgb(a.surface)}get surfaceDim(){return this.getArgb(a.surfaceDim)}get surfaceBright(){return this.getArgb(a.surfaceBright)}get surfaceContainerLowest(){return this.getArgb(a.surfaceContainerLowest)}get surfaceContainerLow(){return this.getArgb(a.surfaceContainerLow)}get surfaceContainer(){return this.getArgb(a.surfaceContainer)}get surfaceContainerHigh(){return this.getArgb(a.surfaceContainerHigh)}get surfaceContainerHighest(){return this.getArgb(a.surfaceContainerHighest)}get onSurface(){return this.getArgb(a.onSurface)}get surfaceVariant(){return this.getArgb(a.surfaceVariant)}get onSurfaceVariant(){return this.getArgb(a.onSurfaceVariant)}get inverseSurface(){return this.getArgb(a.inverseSurface)}get inverseOnSurface(){return this.getArgb(a.inverseOnSurface)}get outline(){return this.getArgb(a.outline)}get outlineVariant(){return this.getArgb(a.outlineVariant)}get shadow(){return this.getArgb(a.shadow)}get scrim(){return this.getArgb(a.scrim)}get surfaceTint(){return this.getArgb(a.surfaceTint)}get primary(){return this.getArgb(a.primary)}get onPrimary(){return this.getArgb(a.onPrimary)}get primaryContainer(){return this.getArgb(a.primaryContainer)}get onPrimaryContainer(){return this.getArgb(a.onPrimaryContainer)}get inversePrimary(){return this.getArgb(a.inversePrimary)}get secondary(){return this.getArgb(a.secondary)}get onSecondary(){return this.getArgb(a.onSecondary)}get secondaryContainer(){return this.getArgb(a.secondaryContainer)}get onSecondaryContainer(){return this.getArgb(a.onSecondaryContainer)}get tertiary(){return this.getArgb(a.tertiary)}get onTertiary(){return this.getArgb(a.onTertiary)}get tertiaryContainer(){return this.getArgb(a.tertiaryContainer)}get onTertiaryContainer(){return this.getArgb(a.onTertiaryContainer)}get error(){return this.getArgb(a.error)}get onError(){return this.getArgb(a.onError)}get errorContainer(){return this.getArgb(a.errorContainer)}get onErrorContainer(){return this.getArgb(a.onErrorContainer)}get primaryFixed(){return this.getArgb(a.primaryFixed)}get primaryFixedDim(){return this.getArgb(a.primaryFixedDim)}get onPrimaryFixed(){return this.getArgb(a.onPrimaryFixed)}get onPrimaryFixedVariant(){return this.getArgb(a.onPrimaryFixedVariant)}get secondaryFixed(){return this.getArgb(a.secondaryFixed)}get secondaryFixedDim(){return this.getArgb(a.secondaryFixedDim)}get onSecondaryFixed(){return this.getArgb(a.onSecondaryFixed)}get onSecondaryFixedVariant(){return this.getArgb(a.onSecondaryFixedVariant)}get tertiaryFixed(){return this.getArgb(a.tertiaryFixed)}get tertiaryFixedDim(){return this.getArgb(a.tertiaryFixedDim)}get onTertiaryFixed(){return this.getArgb(a.onTertiaryFixed)}get onTertiaryFixedVariant(){return this.getArgb(a.onTertiaryFixedVariant)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class K extends U{constructor(e,n,r){super({sourceColorArgb:e.toInt(),variant:_.EXPRESSIVE,contrastLevel:r,isDark:n,primaryPalette:y.fromHueAndChroma(X(e.hue+240),40),secondaryPalette:y.fromHueAndChroma(U.getRotatedHue(e,K.hues,K.secondaryRotations),24),tertiaryPalette:y.fromHueAndChroma(U.getRotatedHue(e,K.hues,K.tertiaryRotations),32),neutralPalette:y.fromHueAndChroma(e.hue+15,8),neutralVariantPalette:y.fromHueAndChroma(e.hue+15,12)})}}K.hues=[0,21,51,121,151,191,271,321,360];K.secondaryRotations=[45,95,45,20,45,90,45,45,45];K.tertiaryRotations=[120,120,20,45,20,15,20,120,120];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jt extends U{constructor(e,n,r){super({sourceColorArgb:e.toInt(),variant:_.FRUIT_SALAD,contrastLevel:r,isDark:n,primaryPalette:y.fromHueAndChroma(X(e.hue-50),48),secondaryPalette:y.fromHueAndChroma(X(e.hue-50),36),tertiaryPalette:y.fromHueAndChroma(e.hue,36),neutralPalette:y.fromHueAndChroma(e.hue,10),neutralVariantPalette:y.fromHueAndChroma(e.hue,16)})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gt extends U{constructor(e,n,r){super({sourceColorArgb:e.toInt(),variant:_.MONOCHROME,contrastLevel:r,isDark:n,primaryPalette:y.fromHueAndChroma(e.hue,0),secondaryPalette:y.fromHueAndChroma(e.hue,0),tertiaryPalette:y.fromHueAndChroma(e.hue,0),neutralPalette:y.fromHueAndChroma(e.hue,0),neutralVariantPalette:y.fromHueAndChroma(e.hue,0)})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kt extends U{constructor(e,n,r){super({sourceColorArgb:e.toInt(),variant:_.NEUTRAL,contrastLevel:r,isDark:n,primaryPalette:y.fromHueAndChroma(e.hue,12),secondaryPalette:y.fromHueAndChroma(e.hue,8),tertiaryPalette:y.fromHueAndChroma(e.hue,16),neutralPalette:y.fromHueAndChroma(e.hue,2),neutralVariantPalette:y.fromHueAndChroma(e.hue,2)})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $t extends U{constructor(e,n,r){super({sourceColorArgb:e.toInt(),variant:_.RAINBOW,contrastLevel:r,isDark:n,primaryPalette:y.fromHueAndChroma(e.hue,48),secondaryPalette:y.fromHueAndChroma(e.hue,16),tertiaryPalette:y.fromHueAndChroma(X(e.hue+60),24),neutralPalette:y.fromHueAndChroma(e.hue,0),neutralVariantPalette:y.fromHueAndChroma(e.hue,0)})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ht extends U{constructor(e,n,r){super({sourceColorArgb:e.toInt(),variant:_.TONAL_SPOT,contrastLevel:r,isDark:n,primaryPalette:y.fromHueAndChroma(e.hue,36),secondaryPalette:y.fromHueAndChroma(e.hue,16),tertiaryPalette:y.fromHueAndChroma(X(e.hue+60),24),neutralPalette:y.fromHueAndChroma(e.hue,6),neutralVariantPalette:y.fromHueAndChroma(e.hue,8)})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $ extends U{constructor(e,n,r){super({sourceColorArgb:e.toInt(),variant:_.VIBRANT,contrastLevel:r,isDark:n,primaryPalette:y.fromHueAndChroma(e.hue,200),secondaryPalette:y.fromHueAndChroma(U.getRotatedHue(e,$.hues,$.secondaryRotations),24),tertiaryPalette:y.fromHueAndChroma(U.getRotatedHue(e,$.hues,$.tertiaryRotations),32),neutralPalette:y.fromHueAndChroma(e.hue,10),neutralVariantPalette:y.fromHueAndChroma(e.hue,12)})}}$.hues=[0,41,61,101,131,181,251,301,360];$.secondaryRotations=[18,15,10,12,15,18,15,12,12];$.tertiaryRotations=[35,30,20,25,30,35,30,25,25];/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dt(t){const e=At(t),n=kt(t),r=Mt(t),o=[e.toString(16),n.toString(16),r.toString(16)];for(const[i,s]of o.entries())s.length===1&&(o[i]="0"+s);return"#"+o.join("")}function vt(t){t=t.replace("#","");const e=t.length===3,n=t.length===6,r=t.length===8;if(!e&&!n&&!r)throw new Error("unexpected hex "+t);let o=0,i=0,s=0;return e?(o=G(t.slice(0,1).repeat(2)),i=G(t.slice(1,2).repeat(2)),s=G(t.slice(2,3).repeat(2))):n?(o=G(t.slice(0,2)),i=G(t.slice(2,4)),s=G(t.slice(4,6))):r&&(o=G(t.slice(2,4)),i=G(t.slice(4,6)),s=G(t.slice(6,8))),(255<<24|(o&255)<<16|(i&255)<<8|s&255)>>>0}function G(t){return parseInt(t,16)}const Jt=[{id:"tonal",label:"Tonal spot"},{id:"vibrant",label:"Vibrant"},{id:"expressive",label:"Expressive"},{id:"neutral",label:"Neutral"},{id:"rainbow",label:"Rainbow"},{id:"fruit",label:"Fruit salad"},{id:"mono",label:"Monochrome"}],Pt={seed:null,style:"tonal"},Zt=[{name:"Red",hex:"#e53935"},{name:"Pink",hex:"#d81b60"},{name:"Purple",hex:"#6750a4"},{name:"Indigo",hex:"#3f51b5"},{name:"Blue",hex:"#1e88e5"},{name:"Teal",hex:"#00897b"},{name:"Green",hex:"#43a047"},{name:"Olive",hex:"#9e9d24"},{name:"Amber",hex:"#ffb300"},{name:"Brown",hex:"#795548"},{name:"Original orange",hex:"#ffb77c"}];function wt(t){if(typeof t!="string")return null;const e=t.trim().toLowerCase();return/^#[0-9a-f]{6}$/.test(e)?e:null}function Qt(t){try{const e=JSON.parse(t??"null"),n=Jt.some(r=>r.id===(e==null?void 0:e.style))?e.style:Pt.style;return{seed:wt(e==null?void 0:e.seed),style:n}}catch{return{...Pt}}}function Ft(t,e,n){const r=S.fromInt(vt(t));switch(e){case"vibrant":return new $(r,n,0);case"expressive":return new K(r,n,0);case"neutral":return new Kt(r,n,0);case"rainbow":return new $t(r,n,0);case"fruit":return new jt(r,n,0);case"mono":return new Gt(r,n,0);default:return new Ht(r,n,0)}}function Xt(t,e,n){const r=Ft(t,e,n),o=l=>Dt(l).toUpperCase(),i={primary:r.primary,"on-primary":r.onPrimary,"primary-container":r.primaryContainer,"on-primary-container":r.onPrimaryContainer,secondary:r.secondary,"on-secondary":r.onSecondary,"secondary-container":r.secondaryContainer,"on-secondary-container":r.onSecondaryContainer,tertiary:r.tertiary,"on-tertiary":r.onTertiary,surface:r.surface,"surface-dim":r.surfaceDim,"surface-bright":r.surfaceBright,"surface-container-lowest":r.surfaceContainerLowest,"surface-container-low":r.surfaceContainerLow,"surface-container":r.surfaceContainer,"surface-container-high":r.surfaceContainerHigh,"surface-container-highest":r.surfaceContainerHighest,"on-surface":r.onSurface,"on-surface-variant":r.onSurfaceVariant,outline:r.outline,"outline-variant":r.outlineVariant,error:r.error,"on-error":r.onError,background:r.background,"on-background":r.onBackground},s={};for(const[l,h]of Object.entries(i))s[`--md-sys-color-${l}`]=o(h);const c=n?{bg:r.surface,nav:r.surfaceContainerLow,"nav-hover":r.neutralPalette.tone(17),surface:r.surfaceContainer,"surface-2":r.surfaceContainerHigh,accent:r.secondaryContainer,"on-accent":r.onSecondaryContainer,primary:r.primary,"primary-bright":r.primaryPalette.tone(90),"primary-container":r.primaryContainer,"on-primary":r.onPrimary,text:r.onSurface,"text-dim":r.onSurfaceVariant,"text-muted":r.neutralVariantPalette.tone(65),border:r.neutralPalette.tone(17),"border-strong":r.outlineVariant,fav:r.error}:{bg:r.surface,nav:r.surfaceContainerLow,"nav-hover":r.surfaceContainerHigh,surface:r.surfaceContainer,"surface-2":r.surfaceContainerHigh,accent:r.secondaryContainer,"on-accent":r.onSecondaryContainer,primary:r.primary,"primary-bright":r.primary,"primary-container":r.primaryContainer,"on-primary":r.onPrimary,text:r.onSurface,"text-dim":r.onSurfaceVariant,"text-muted":r.outline,border:r.neutralVariantPalette.tone(88),"border-strong":r.outlineVariant,fav:r.error};for(const[l,h]of Object.entries(c))s[`--oppai-${l}`]=o(h);return s}const Tt=1;function te(t){return JSON.stringify({...t,css:Wt(t),v:Tt})}function ee(t){try{const e=JSON.parse(t??"null");return!!wt(e==null?void 0:e.seed)&&(e==null?void 0:e.v)!==Tt}catch{return!1}}function Wt(t){if(!t.seed)return"";const e=(n,r)=>`${n} {
${Object.entries(Xt(t.seed,t.style,r)).map(([o,i])=>`  ${o}: ${i};`).join(`
`)}
}`;return`${e(":root",!0)}
${e(':root[data-theme="light"]',!1)}
`}function re(t,e){const n=Ft(t,e,!1);return[n.primaryPalette.tone(70),n.secondaryPalette.tone(80),n.tertiaryPalette.tone(70)].map(r=>Dt(r))}function ne(t){const e=/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?\s*\)$/.exec(t.trim());return!e||e[4]!==void 0&&Number(e[4])===0?null:"#"+[e[1],e[2],e[3]].map(n=>Number(n).toString(16).padStart(2,"0")).join("")}export{Pt as DEFAULT_YOU,Tt as YOU_CSS_VERSION,Zt as YOU_SEEDS,Jt as YOU_STYLES,wt as cleanSeed,ne as hexFromCss,Qt as readYouPref,te as storedYou,Wt as youCss,ee as youIsStale,re as youPreview,Xt as youTokens};
