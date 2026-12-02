import*as f from'fs';let P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output',
X=c=>({e:c}),VE=X('#VALUE!'),NA=X('#N/A'),NM=X('#NUM!'),DV=X('#DIV/0!'),RE=X('#REF!'),
nu=v=>typeof v=='number',st=v=>typeof v=='string',
N=v=>v?.e?v:st(v)?/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)? *%?$/i.test(v=v.trim())?parseFloat(v)/(/%/.test(v)?100:1):VE:+(v??0),
T=v=>v?.e?v:nu(v)?''+ +v.toPrecision(15):v===!!v?(v+'').toUpperCase():v??'',
B=v=>v?.e?v:st(v)?/^(true|false)$/i.test(v)?/^t/i.test(v):VE:!!v,
In=v=>(v=N(v)).e?v:Math.trunc(v),
tr=v=>'nsb'.indexOf((typeof v)[0]),
K=(a,b)=>{let D=[0,'',!1];a??=D[tr(b)];b??=D[tr(a)];let x=tr(a),y=tr(b);return x-y||(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0)},
lk=(v,cs,t)=>{let r=-1,i=0,c;for(let w of cs){if(typeof w==typeof v){c=K(w,v);if(!t&&!c)return i;if(c*t>0)break;if(t)r=i}i++}return r},
C,F,M,tk,p,D,
g=(c,r,k=String.fromCharCode(65+c)+r)=>k in M?M[k]:k in F?M[k]=V(F[k]):C[k],
L=n=>{let o=[],r=n[2],c;for(;r<=n[4];r++)for(c=n[1];c<=n[3];)o.push(g(c++,r));return o},
bn=(s,n)=>()=>{let l=n();while(s.includes(tk[p]))l=['o',tk[p++],l,n()];return l},
rf=s=>(s=/^\$?([A-Z])\$?(\d+)$/.exec(s))&&[s[1].charCodeAt()-65,+s[2]],
E7=()=>{let s=tk[p++],u=s.toUpperCase(),a,b;
if(s=='('){a=E0();p++;return a}
if(s[0]=='"')return['v',s.slice(1,-1).replace(/""/g,'"')];
if(/^\d/.test(s))return['v',+s];
if(tk[p]=='('){p++;a=[];if(tk[p]!=')')do a.push(E0());while(tk[p++]==',');else p++;return['f',u,a]}
if(u=='TRUE'||u=='FALSE')return['v',u>'T'];
if(!(a=b=rf(s)))return['v',X('#NAME?')];
if(tk[p]==':')p++,b=rf(tk[p++]);
D.push(a=['r',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),a!=b]);return a},
E6=()=>'+-'.includes(tk[p])?[tk[p++],E6()]:E7(),
E5=()=>{let l=E6();while(tk[p]=='%')p++,l=['%',l];return l},
E0=bn('<=>=<>',bn('&',bn('+-',bn('*/',bn('^',E5))))),
AR={SUM:9,AVERAGE:9,MIN:9,MAX:9,COUNT:9,CONCAT:9,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11},
V=n=>{let[k,a,b,c]=n,x,y,z,i,v,t,l,A=b;
if(k=='v')return a;
if(k=='r')return n[5]?VE:g(a,b);
if(k=='+')return V(a);
if(k=='-'||k=='%')return(x=N(V(a))).e?x:k=='%'?x/100:-x||0;
if(k=='o'){
if(a=='&')return(x=T(V(b))).e?x:(y=T(V(c))).e?y:x+y;
if('<=>'.includes(a[0])){if((x=V(b))?.e)return x;if((y=V(c))?.e)return y;z=K(x,y);return{'=':!z,'<>':!!z,'<':z<0,'>':z>0,'<=':z<1,'>=':z>-1}[a]}
if((x=N(V(b))).e)return x;if((y=N(V(c))).e)return y;
z=a=='+'?x+y:a=='-'?x-y:a=='*'?x*y:a=='/'?y?x/y:DV:x||y>0?x**y:y?DV:NM;
return z.e?z:isFinite(z)?z:NM}
l=A.length;z=AR[a];if(!z)return X('#NAME?');if(l<(z/10|0)||z>9&&l>z%10)return VE;
if(a=='IF')return(x=B(V(A[0]))).e?x:x?V(A[1]):l>2?V(A[2]):!1;
if(a=='COUNT'){x=0;for(i of A)for(v of i[0]=='r'?L(i):[V(i)])(i[0]=='r'?nu(v):v!==void 0&&!N(v).e)&&x++;return x}
if(a=='CONCAT'){x='';for(i of A)for(v of i[0]=='r'?L(i):[V(i)]){if((v=T(v)).e)return v;x+=v}return x}
if(z==9){y=[];for(i of A)for(v of i[0]=='r'?L(i):[N(V(i))]){if(v?.e)return v;nu(v)&&y.push(v)}
if(a[0]=='M')return y.length?Math[a.toLowerCase()](...y):0;x=0;for(v of y)x+=v;return isFinite(x)?a=='SUM'?x:y.length?x/y.length:DV:NM}
if(a=='VLOOKUP'||a=='MATCH'){x=V(A[0]);if(x?.e)return x;if(x===void 0)return NA;t=A[1];if(t[0]!='r')return VE;
if(a[0]=='M'){if((y=l>2?In(V(A[2])):1).e)return y;if(t[4]>t[2]&&t[3]>t[1])return NA;i=lk(x,L(t),Math.sign(y));return i<0?NA:i+1}
if((y=In(V(A[2]))).e)return y;z=l>3?B(V(A[3])):!0;if(z.e)return z;if(y<1)return VE;if(y>t[3]-t[1]+1)return RE;
i=lk(x,L(['r',t[1],t[2],t[1],t[4]]),z?1:0);return i<0?NA:g(t[1]+y-1,t[2]+i)}
if(a=='INDEX'){t=A[0];if(t[0]!='r')return VE;let h=t[4]-t[2]+1,w=t[3]-t[1]+1;if((x=In(V(A[1]))).e)return x;y=1;if(l>2&&(y=In(V(A[2]))).e)return y;if(l<3&&h<2&&w>1)y=x,x=1;
return x<1||y<1?VE:x>h||y>w?RE:g(t[1]+y-1,t[2]+x-1)}
if(a[0]=='L'||a[0]=='R'){if((x=T(V(A[0]))).e)return x;if(a=='LEN')return x.length;if((y=l>1?In(V(A[1])):1).e)return y;return y<0?VE:a<'M'?x.slice(0,y):x.slice(Math.max(0,x.length-y))}
if(a=='DATE'){y=[];for(i of A){if((x=In(V(i))).e)return x;y.push(x)}x=Date.UTC(y[0],y[1]-1,y[2])/864e5+25569;return y[0]<1900||y[0]>9999||!(x>60&&x<2958466)?NM:x}
if((x=N(V(A[0]))).e)return x;x=Math.floor(x);if(!(x>60&&x<2958466))return NM;v=new Date((x-25569)*864e5);return a[0]=='Y'?v.getUTCFullYear():a[0]=='M'?v.getUTCMonth()+1:v.getUTCDate()};
for(let id of f.readdirSync(I).sort()){C={};F={};M={};let E={},ks=[],d=I+'/'+id;
for(let ln of f.readFileSync(d+'/workbook.txt','utf8').split('\n')){let[k,s]=ln.split('\t');if(s==void 0)continue;
if(s[0]=='='){tk=s.slice(1).match(/\d+(\.\d+)?|"([^"]|"")*"|[\w$.]+|<>|<=|>=|\S/g);p=0;D=[];F[k]=E0();E[k]=D;ks.push(k)}
else C[k]=s[0]=="'"?s.slice(1):s=='TRUE'||s!='FALSE'&&(/^-?\d+(\.\d+)?$/.test(s)?+s:s)}
let ed={};for(let k of ks)ed[k]=ks.filter(q=>{let[c,r]=rf(q);return E[k].some(n=>c>=n[1]&&c<=n[3]&&r>=n[2]&&r<=n[4])});
for(let k of ks){let s=new Set,w=[...ed[k]];while(w.length){let y=w.pop();if(y==k){M[k]=X('#CIRC!');break}s.has(y)||(s.add(y),w.push(...ed[y]))}}
f.mkdirSync(d=O+'/'+id,{recursive:!0});
f.writeFileSync(d+'/values.txt',ks.map(k=>{let v=g(...rf(k));return k+'\t'+(v===void 0?0:v.e??(st(v)?JSON.stringify(v):v===!!v?(v+'').toUpperCase():v))+'\n'}).join(''))}
