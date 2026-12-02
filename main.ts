import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
let m,M,C
const e=v=>v?.e,f=x=>x*0==0?x:UE,Y=v=>typeof v,VE={e:'#VALUE!'},DE={e:'#DIV/0!'},RE={e:'#REF!'},NE={e:'#NAME?'},AE={e:'#N/A'},UE={e:'#NUM!'},CE={e:'#CIRC!'},TF={TRUE:true,FALSE:false}
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|([<>=]{1,2}|[-+*/^&%(),]))/y
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>Y(v)=='number'?v:v==null?0:e(v)?v:Y(v)=='boolean'?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:VE
const T=v=>Y(v)=='string'?v:v==null?'':e(v)?v:Y(v)=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''
const B=v=>Y(v)=='boolean'?v:e(v)?v:v==null?false:Y(v)=='number'?!!v:TF[v.toUpperCase()]??VE
const R=v=>({number:0,string:1}[Y(v)]??2)
const Z=x=>[0,'',false][R(x)],Q=(a,b)=>{a=a??Z(b);b=b??Z(a);const x=R(a),y=R(b);if(x-y)return x>y?1:-1;if(x==1){a=a.toLowerCase(),b=b.toLowerCase()}return(a>b)-(a<b)}
const CH=(f,l,u)=>(...a)=>a[0].length<l||a[0].length>u?VE:f(...a)
const W=v=>e(v)?v:Math.trunc(v),J=x=>W(N(v(x)))
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function p(s){
const t=[];let i=0;K.lastIndex=0
while(m=K.exec(s))t.push(m)
const op=v=>t[i]?.[5]===v
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=[5,t[i++][5],a,n()];return a}
const prim=()=>{
const x=t[i++]
if(x[1])return[0,+x[1]]
if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')]
if(x[3]){const p=x[3].replaceAll('$','').split(':'),a=cr(p[0]),b=cr(p[1]||p[0]);return[1,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return[0,TF[w]??NE];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return[4,w,a]}
const e=cmp();i++;return e};
const un=()=>{let a=op('-')|op('+')?[2,t[i++][5],un()]:prim();while(op('%'))i++,a=[3,0,a];return a}
const cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'=<> < ><= >=');
return cmp()}
const g=(c,r)=>{const k=r*32+c,x=M.get(k);return!x?null:!x.a?x.v:C.has(k)?CE:x.v??=v(x.a)??0};
const A=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o};
const U=a=>{const o=[];for(const n of a)if(n[0]^1){const w=N(v(n));if(e(w))return w;o.push(w)}else for(const v of A(n)){if(e(v))return v;Y(v)=='number'&&o.push(v)}return o};
const Ag=(a,k)=>{const x=U(a);return e(x)?x:k(x)},SM=x=>x.reduce((s,y)=>s+y,0);
const L=(v,l,t)=>{let f=-1;for(const k in l){const x=l[k];if(x==null||e(x)||R(x)!=R(v))continue;const o=Q(x,v);if(!t&&!o)return+k;if(t){if(t==1?o<=0:o>=0)f=k;else break}}return+f};
const S=CH((a,l)=>{
const t=T(v(a[0]));if(e(t))return t;
const n=a.length==2?J(a[1]):1;if(e(n))return n;
if(n<0)return VE;
return l?t.slice(0,n):t.slice(-n||1/0)},1,2);
const P=CH((a,k)=>{let n=J(a[0]);if(e(n))return n;if(n<61||n>2958465)return UE;const d=new Date((n-25569)*864e5);return+d.toJSON().slice(0,10).split('-')[k]},1,1);
const F={
SUM:a=>Ag(a,x=>f(SM(x))),
AVERAGE:a=>Ag(a,x=>x.length?f(SM(x)/x.length):DE),
MIN:a=>Ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>Ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){if(x[0]^1){const w=v(x);n+=w!=null&&!e(w)&&(Y(w)!='string'||!e(N(w)))}else{for(const v of A(x))n+=Y(v)=='number'}}return n},
IF:CH(a=>{const c=B(v(a[0]));return e(c)?c:c?v(a[1]):a[2]?v(a[2]):false},2,3),
VLOOKUP:CH(a=>{
const w=v(a[0]);if(e(w))return w;if(w==null)return AE;
const q=a[1];if(q[0]!=1)return VE;
const c=J(a[2]);if(e(c))return c;
const p=a.length==4?B(v(a[3])):true;if(e(p))return p;
if(c<1)return VE;if(c>q[3]-q[1]+1)return RE;
const l=A([1,q[1],q[2],q[1],q[4]]);
const k=L(w,l,p?1:0);
if(k<0)return AE;
return g(q[1]+c-1,q[2]+k)},3,4),
INDEX:CH(a=>{
const q=a[0];if(q[0]!=1)return VE;
let r=J(a[1]);if(e(r))return r;
let c=1;
if(a.length==3){c=J(a[2]);if(e(c))return c}
else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return VE;
if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RE;
return g(q[1]+c-1,q[2]+r-1)},2,3),
MATCH:CH(a=>{
const w=v(a[0]);if(e(w))return w;if(w==null)return AE;
const q=a[1];if(q[0]!=1)return VE;
let t=1;
if(a.length==3){t=J(a[2]);if(e(t))return t;t=Math.sign(t)}
if(q[2]!=q[4]&&q[1]!=q[3])return AE;
const k=L(w,A(q),t);
return k<0?AE:k+1},2,3),
CONCAT:a=>{let s='';for(const x of a)for(const w of x[0]^1?[v(x)]:A(x)){const t=T(w);if(e(t))return t;s+=t}return s},
LEFT:a=>S(a,1),
RIGHT:a=>S(a,0),
LEN:CH(a=>{const t=T(v(a[0]));return e(t)?t:t.length},1,1),
DATE:CH(a=>{const p=a.map(J),z=p.find(e);if(z)return z;const[y,m,d]=p,s=Date.UTC(y,m-1,d)/864e5+25569;return y>=1900&&y<=9999&&s>=61&&s<=2958465?s:UE},3,3),
YEAR:a=>P(a,0),
MONTH:a=>P(a,1),
DAY:a=>P(a,2)};
function v(n){
const k=n[0];
if(!k)return n[1];
if(k==1)return n[1]==n[3]&&n[2]==n[4]?g(n[1],n[2]):VE;
if(k==2){const w=v(n[2]);if(n[1]=='+')return w;const x=N(w);return e(x)?x:-x}
if(k==3){const x=N(v(n[2]));return e(x)?x:x/100}
if(k==4)return F[n[1]]?F[n[1]](n[2]):NE;
const o=n[1],a=v(n[2]),b=v(n[3]);
if(e(a))return a;if(e(b))return b;
if(o=='&')return T(a)+T(b);
if(o=='='||o[0]=='<'||o[0]=='>'){
const r=Q(a,b);
return o=='='?r==0:o=='<>'?r!=0:(o[0]=='<'?r:-r)<0||o[1]=='='&&r==0}
const x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;
return o=='+'?f(x+y):o=='-'?f(x-y):o=='*'?f(x*y):o=='/'?(y?f(x/y):DE):!x?y==0?UE:y<0?DE:0:(x**y)!=(x**y)?UE:f(x**y)}
function wb(text){
M=new Map();
const ord=[],Fs=[];
for(const line of text.split('\n')){
if(!line)continue;
const[ref,s]=line.split('\t'),x={},k=ref.slice(1)*32+ref.charCodeAt(0)-64;
if(s[0]=='='){x.a=p(s.slice(1));ord.push([ref,k]);Fs.push([k,x])}
else x.v=s[0]=="'"?s.slice(1):TF[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
M.set(k,x)}
for(const[,x]of Fs){
const s=new Set(),w=n=>{const k=n[0];
if(k==1)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)M.get(r*32+c)?.a&&s.add(r*32+c)
else if(k==4)for(const a of n[2])w(a);
else if(k){w(n[2]);n[3]&&w(n[3])}};
w(x.a);x.d=[...s]}
C=new Set();
for(const[k,x]of Fs){
const s=new Set(x.d);
for(const j of s)for(const y of M.get(j).d)s.add(y);
if(s.has(k))C.add(k)}
const fmt=v=>e(v)?v.e:Y(v)=='string'?JSON.stringify(v):Y(v)=='boolean'?v?'TRUE':'FALSE':''+v;
return ord.map(([ref,k])=>ref+'\t'+fmt(g(k&31,k>>5))+'\n').join('')}
for(const id of fs.readdirSync(I)){
fs.mkdirSync(O+'/'+id);
fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
