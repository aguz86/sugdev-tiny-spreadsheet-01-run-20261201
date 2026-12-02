import f from"fs"
let{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env
let E=v=>v?.[0]=="#"
let X=/"[^"]*"|[A-Z$]+\d+(?::[A-Z$]+\d+)?|[A-Z]+|[\d.]+|<>|<=|>=|\S/g
let w,j,A,V,R,Y
let K=(v,t)=>{if(E(v))return v;if(v===null)return t==1?"":t==2?false:0;if(typeof v=="boolean")return t==1?v?"TRUE":"FALSE":t==2?v:v?1:0;if(v===+v)return t==1?String(Number(v.toPrecision(15))):t==2?v!==0:v;if(t==1)return v;if(t==2)return v=="TRUE"?true:v=="FALSE"?false:"#VALUE!";let m=/^\s*([+-]?[\d.]+)\s*(%?)\s*$/.exec(v);return m?Number(m[1])/(m[2]?100:1):"#VALUE!"}
let Z=v=>v===+v?0:v?.slice!=null?1:2
let D=(a,b)=>{if(a===null)a=[0,"",false][Z(b)];else if(b===null)b=[0,"",false][Z(a)];let p=Z(a),q=Z(b);if(p+q==2)a=a.toLowerCase(),b=b.toLowerCase();return p-q||(a<b?-1:a>b?1:0)}
let L=(v,l,t)=>{let n=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x===null||E(x)||Z(x)!=Z(v))continue;let o=D(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)n=k;else break}return n}
let T=m=>{let o=[];for(let r=m[1];r<=m[3];r++)for(let c=m[0];c<=m[2];c++)o.push(g(r*32+c));return o}
let U=a=>{let o=[];for(let[v,m]of a)for(let x of m?T(m):[v]){if(m){if(E(x))return x;if(x===+x)o.push(x)}else if(E(x=K(x,0)))return x;else o.push(x)}return o}
let J=(a,k)=>{let x=U(a);if(E(x))return x;let t=k>1?(x[0]??0):0;for(let v of x)t=k==2?v<t?v:t:k==3?v>t?v:t:t+v;return k==1?x.length?t/x.length:"#DIV/0!":t}
let y=(a,l)=>{let t=K(a[0][0],1);if(E(t))return t;let n=a.length==2?a[1][0]:1;return l?t.slice(0,n):t.slice(-n)}
let q=(a,k)=>{let d=new Date((a[0][0]-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
let b=(o,a,c)=>{R=0;if(E(a))return a;if(E(c))return c;if(o=="&"){let x=K(a,1),y=K(c,1);return E(x)?x:E(y)?y:x+y}if("=<>".includes(o[0])){let k=D(a,c);return o=="="?k==0:o=="<>"?k!=0:eval("k"+o+"0")}let x=K(a,0),y=K(c,0),p;if(E(x))return x;if(E(y))return y;return o=="/"?y==0?"#DIV/0!":x/y:o=="^"?x==0&&y==0?"#NUM!":x==0&&y<0?"#DIV/0!":isFinite(p=Math.pow(x,y))?p:"#NUM!":eval("x"+o+"y")}
let P=p=>{let t=w[j++],v;if(t=="-"){let x=P(9);R=0;v=E(x=K(x,0))?x:-x||0}else if(t=="("){v=P(0);j++}else if(t[0]=='"'){R=0;v=t.slice(1,-1)}else if(t==+t){R=0;v=+t}else if(/\d/.test(t)){let s=t.replaceAll("$","").split(":"),a=s[0].charCodeAt(0)-64,r=+s[0].slice(1),c=s[1]?s[1].charCodeAt(0)-64:a,d=s[1]?+s[1].slice(1):r;v=g(r*32+a);Y=[a,r,c,d];R=1}else if(t=="TRUE"||t=="FALSE"){R=0;v=t=="TRUE"}else if(w[j]=="("){j++;let a=[];do{a.push([P(0),R?Y:0])}while(w[j]==","&&j++);j++;R=0;v=F[t]?F[t](a):"#NAME?"}else{R=0;v="#NAME?"}while(w[j]=="%"){j++;let x=K(v,0);v=E(x)?x:x/100;R=0}for(;;){let u=w[j],i="=<>&+-*/^".indexOf(u?.[0]);if(i<0)break;let q=+"000122334"[i];if(q<p)break;j++;v=b(u,v,P(q+1))}return v}
let g=k=>{let v=V[k];if(v!==undefined)return v;let c=A[k];if(!c||c.f==null)return c?c.v:null;V[k]="#CIRC!";let a=[w,j];w=c.f.match(X);j=0;V[k]=v=P(0);[w,j]=a;return v}
let n=x=>x[0]=="'"?x.slice(1):x=="TRUE"?true:x=="FALSE"?false:+x==x?+x:x
let m=v=>E(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":v?.slice!=null?'"'+v+'"':v+""
let F={SUM:a=>J(a,0),AVERAGE:a=>J(a,1),MIN:a=>J(a,2),MAX:a=>J(a,3),
COUNT:a=>{let n=0;for(let[v,m]of a)for(let x of m?T(m):[v])if(m?x===+x:!E(K(x,0)))n++;return n},
IF:a=>{let c=K(a[0][0],2);if(E(c))return c;return c?a[1][0]:a[2][0]},
VLOOKUP:a=>{let v=a[0][0],q=a[1][1],c=a[2][0],p=a.length==4?a[3][0]:true;if(c>q[2]-q[0]+1)return "#REF!";let k=L(v,T([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return "#N/A";return g((q[1]+k)*32+q[0]+c-1)},
INDEX:a=>{let q=a[0][1],r=a[1][0];if(E(r))return r;let c=a.length==3?a[2][0]:1;if(r<1||r>q[3]-q[1]+1)return r<1?"#VALUE!":"#REF!";return g((q[1]+r-1)*32+q[0]+c-1)},
MATCH:a=>{let t=a.length==3?a[2][0]:1,k=L(a[0][0],T(a[1][1]),t);return k<0?"#N/A":k+1},
CONCAT:a=>{let s="",t;for(let[v,m]of a)for(let x of m?T(m):[v]){if(E(t=K(x,1)))return t;s+=t}return s},
LEFT:a=>y(a,1),RIGHT:a=>y(a,0),
LEN:a=>{let t=K(a[0][0],1);return E(t)?t:t.length},
DATE:a=>{let y=a[0][0],m=a[1][0],d=a[2][0];if(y<1900||y>9999)return "#NUM!";return Date.UTC(y,m-1,d)/864e5+25569},
YEAR:a=>q(a,0),MONTH:a=>q(a,1),DAY:a=>q(a,2)}
for(let d of f.readdirSync(I)){A=[];let FL=[];for(let l of f.readFileSync(I+"/"+d+"/workbook.txt","utf8").trim().split("\n")){let[r,c]=l.split("\t"),k=(+r.slice(1))*32+r.charCodeAt(0)-64,e=c[0]=="=";A[k]={f:e?c.slice(1):null,v:e?0:n(c)};if(e)FL.push([k,r])}V=[];let o="";for(let[k,r]of FL)o+=r+"\t"+m(g(k))+"\n";f.mkdirSync(O+"/"+d,{recursive:true});f.writeFileSync(O+"/"+d+"/values.txt",o)}
