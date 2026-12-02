import*as F from'node:fs';
const{MAKEFUN_INPUT_DIR:ID='/input',MAKEFUN_OUTPUT_DIR:OD='/output'}=process.env;
const iE=v=>v?.e,M=Math;
const[DV,VL,RE,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const tN=v=>{
if(typeof v!='string')return v===null?0:typeof v=='object'?v:+v;
let s=v.trim(),p=s.endsWith('%')?(s=s.slice(0,-1),100):1;
return/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(s)?+s/p:VL;
};const tT=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):iE(v)?v:''+ +v.toPrecision(15);
const tB=v=>{
if(typeof v!='string')return typeof v=='number'?v!==0:v===null?false:v;
return{true:1,false:0}[v.toLowerCase()]??VL;};
const tI=v=>(n=>iE(n)?n:M.trunc(n))(tN(v));
const zz=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const cp=(a,b)=>{
if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();
let rk=v=>'nsb'.indexOf((typeof v)[0]),ra=rk(a),rb=rk(b);
return ra!=rb?ra-rb:a<b?-1:a>b?1:0;
};
const prs=src=>{
let i=0;const sk=()=>{while(src[i]==' ')i++};
function lv(nx,ops){let l=nx(),o;while(sk(),o=ops.find(o=>src.startsWith(o,i))){i+=o.length;l=['o',o,l,nx()]}return l}
const pCmp=()=>lv(()=>lv(()=>lv(()=>lv(()=>lv(pSgn,['^']),['*','/']),['+','-']),['&']),['<>','<=','>=','<','>','=']);
function pSgn(){
sk();let c=src[i];
if('-+'.includes(c))return i++,c=='-'?['o','-',0,pSgn()]:pSgn();
let a=pPri();while(sk(),src[i]=='%'){i++;a=['o','/',a,100]}
return a;
}
function pPri(){
if(src[i]=='('){i++;let x=pCmp();i++;return x}
if(src[i]=='"'){let m=/^"((?:[^"]|"")*)"/.exec(src.slice(i));i+=m[0].length;return m[1].replace(/""/g,'"')}
let m=/^(?:(\d+(\.\d*)?|\.\d+)|\$?([A-Za-z])\$?(\d+)(?::\$?([A-Za-z])\$?(\d+))?|([A-Za-z][A-Za-z0-9_.]*))/.exec(src.slice(i));
i+=m[0].length;if(m[1])return+m[1];
if(m[3]){
let L=q=>(q.charCodeAt(0)&31)-1,c1=L(m[3]),r1=+m[4];
if(m[5]){let c2=L(m[5]),r2=+m[6];return['g',M.min(c1,c2),M.min(r1,r2),M.abs(c2-c1)+1,M.abs(r2-r1)+1]}
return['g',c1,r1,1,1];
}
let u=m[7].toUpperCase();sk();
if(src[i]=='('){
i++;let a=[];sk();
if(src[i]!=')')do a.push(pCmp());while(src[i]==','&&++i);
i++;return['f',u,a];
}
return u=='TRUE'?true:u=='FALSE'?false:['nm'];
}
return pCmp();};
let cells,circ,fs;
const key=(c,r)=>String.fromCharCode(65+c)+r;
const cvK=k=>{
let cl=cells[k];return cl===undefined?null:!Array.isArray(cl)?cl:circ[k]?CI:cells[k]=ev(cl);};
const rc=x=>!Array.isArray(x)||x[0]!='g'?null:Array.from({length:x[3]*x[4]},(_,j)=>key(x[1]+j%x[3],x[2]+(j/x[3]|0)));
const av=g=>rc(g)?.map(cvK)??[ev(g)];
const lk=(vals,v,t)=>{
let last=-1;for(let i=0;i<vals.length;i++){
let w=vals[i];
if(w===null||iE(w)||typeof w!=typeof v)continue;
let c=cp(w,v);
if(t==0){if(c==0)return i}
else if(t*c<=0)last=i;
else break;
}
return last;};
const ev=x=>{
if(!Array.isArray(x))return x;
return x[0]=='nm'?NM:x[0]=='g'?(x[3]==1&x[4]==1?cvK(key(x[1],x[2])):VL):x[0]=='o'?eo(x):ef(x);};
const eo=x=>{
let l=ev(x[2]);if(iE(l))return l;let r=ev(x[3]);if(iE(r))return r;
let o=x[1];
if(o=='&')return tT(l)+tT(r);
if(!'+-*/^'.includes(o)){
if(l===null)l=zz(r);
if(r===null)r=zz(l);
let c=cp(l,r);
return{'=':!c,'<>':!!c,'<':c<0,'>':c>0,'<=':c<1,'>=':c>-1}[o];
}
let a=tN(l),b=tN(r);
if(iE(a))return a;if(iE(b))return b;
let v={'+':a+b,'-':a-b,'*':a*b,'/':b==0?DV:a/b,'^':a==0&&b==0?NU:a==0&&b<0?DV:M.pow(a,b)}[o];
return iE(v)?v:isNaN(v)|!isFinite(v)?NU:v;
};
const vArg=a=>{let v=ev(a[0]);return iE(v)?v:v===null?NA:!rc(a[1])?VL:v};
const ef=x=>{
let f=x[1],a=x[2],n=a.length;
switch(f){case'SUM':case'AVERAGE':case'MIN':case'MAX':case'COUNT':{
if(!n)return VL;let s=0,cnt=0,mn=1/0,mx=-1/0;
for(let g of a){let cs=rc(g);
for(let v of av(g)){
if(f=='COUNT'){cnt+=cs?typeof v=='number':v!==null&!iE(tN(v));continue}
if(iE(v))return v;
let m=cs?(typeof v=='number'?v:null):tN(v);
if(m===null)continue;if(iE(m))return m;
s+=m;cnt++;mn=m<mn?m:mn;mx=m>mx?m:mx;
}
if((f=='SUM'|f=='AVERAGE')&!isFinite(s))return NU;}
return{SUM:s,AVERAGE:cnt?s/cnt:DV,MIN:cnt?mn:0,MAX:cnt?mx:0,COUNT:cnt}[f];}
case'IF':{
if(n<2|n>3)return VL;let b=tB(ev(a[0]));
return iE(b)?b:b?ev(a[1]):n==3?ev(a[2]):false;}
case'VLOOKUP':{
if(n<3|n>4)return VL;
let v=vArg(a);if(iE(v))return v;
let col=tI(ev(a[2])),ap=n==4?tB(ev(a[3])):true;
if(iE(col))return col;if(iE(ap))return ap;
let cs=rc(a[1]),wd=a[1][3];
if(col<1)return VL;if(col>wd)return RE;
let p=lk(cs.filter((_,j)=>!(j%wd)).map(cvK),v,ap?1:0);
return p<0?NA:cvK(cs[p*wd+col-1]);
}
case'INDEX':{
if(n<2|n>3)return VL;
if(!rc(a[0]))return VL;
let t=a[0].slice(1);
let v1=tI(ev(a[1])),col=n==3?tI(ev(a[2])):t[3]==1&t[2]>1?v1:1;
if(iE(v1))return v1;if(iE(col))return col;
let row=n==3|t[3]>1|t[2]==1?v1:1;
if(row<1|col<1)return VL;if(row>t[3]|col>t[2])return RE;
return cvK(key(t[0]+col-1,t[1]+row-1));
}
case'MATCH':{
if(n<2|n>3)return VL;
let v=vArg(a);if(iE(v))return v;
let t=n==3?tI(ev(a[2])):1;if(iE(t))return t;
if(a[1][3]>1&a[1][4]>1)return NA;
let p=lk(rc(a[1]).map(cvK),v,M.sign(t));
return p<0?NA:p+1;
}
case'CONCAT':{
if(!n)return VL;let s='';
for(let g of a)for(let v of av(g)){if(iE(v))return v;s+=tT(v)}
return s;}
case'LEFT':case'RIGHT':case'LEN':{
if(n<1|n>2)return VL;
let s=tT(ev(a[0]));if(iE(s))return s;
if(f=='LEN')return n==1?s.length:VL;let cnt=n==2?tI(ev(a[1])):1;
return iE(cnt)?cnt:cnt<0?VL:f[0]=='L'?s.slice(0,cnt):s.slice(M.max(0,s.length-cnt));
}
case'DATE':{
if(n!=3)return VL;let ds=a.map(g=>tI(ev(g))),bad=ds.find(iE);
if(bad)return bad;let ser=Date.UTC(ds[0],ds[1]-1,ds[2])/864e5+25569;
return ds[0]<1900|ds[0]>9999|ser!=ser|ser<61|ser>2958465?NU:ser;
}
case'YEAR':case'MONTH':case'DAY':{
if(n!=1)return VL;let s=tN(ev(a[0]));if(iE(s))return s;
s=M.floor(s);if(s<61|s>2958465)return NU;
let cd=new Date((s-25569)*864e5);return[cd.getUTCFullYear(),cd.getUTCMonth()+1,cd.getUTCDate()]['YMD'.indexOf(f[0])];}
default:return NM;}};
const refs=x=>!Array.isArray(x)?[]:rc(x)??(x[0]=='o'?[...refs(x[2]),...refs(x[3])]:x[0]=='f'?x[2].flatMap(refs):[]);
const fc=()=>{
let adj={};for(let k in cells)if(fs.has(k))adj[k]=refs(cells[k]).filter(t=>fs.has(t));
let res={};for(let k in adj){
let seen={},st=[...adj[k]];
while(st.length){
let t=st.pop();
if(seen[t])continue;seen[t]=1;
if(adj[t].includes(k)){res[k]=1;break}
st.push(...adj[t]);
}
}
return res;};
for(let id of F.readdirSync(ID)){
let p=ID+'/'+id+'/',q=OD+'/'+id+'/',txt;
try{txt=''+F.readFileSync(p+'workbook.txt')}catch{continue}
cells={};fs=new Set();
for(let line of txt.split('\n')){
if(!line)continue;
let t=line.indexOf('\t'),ref=line.slice(0,t),ct=line.slice(t+1);
cells[ref]=ct[0]=='='?(fs.add(ref),prs(ct.slice(1))):ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:!iE(tN(ct))?tN(ct):ct;
}circ=fc();let out=[];
for(let ref of fs){let v=cvK(ref);out.push(ref+'\t'+(iE(v)?v.e:v===null?'0':typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v))}
F.mkdirSync(q,{recursive:true});F.writeFileSync(q+'values.txt',out.length?out.join('\n')+'\n':'');}
