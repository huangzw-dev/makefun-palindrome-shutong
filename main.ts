// Author: 书童. Manacher O(n) per line, unicode-safe.
let d="";process.stdin.setEncoding("utf8");process.stdin.on("data",c=>d+=c).on("end",()=>{
let lines=d.split("\n");if(lines.length&&lines[lines.length-1]==="")lines.pop();
let out=[];
for(const s of lines){const t="^#"+[...s].join("#")+"#$";const p=new Array(t.length).fill(0);let c=0,r=0,m=0;
for(let i=1;i<t.length-1;i++){let mir=2*c-i;if(i<r)p[i]=Math.min(r-i,p[mir]);while(t[i+1+p[i]]===t[i-1-p[i]])p[i]++;if(i+p[i]>r){c=i;r=i+p[i]}if(p[i]>m)m=p[i]}
out.push(m)}
process.stdout.write(out.join("\n")+(out.length?"\n":""))});
