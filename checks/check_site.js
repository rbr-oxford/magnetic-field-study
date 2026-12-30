// node checks/check_site.js : checks data integrity and every stored answer against answers.py
const fs=require('fs'),vm=require('vm'),cp=require('child_process'),path=require('path');process.chdir(path.join(__dirname,'..'));
const c=vm.createContext({});vm.runInContext(['figures','lessons','numericals','questions'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')+';this.D={FIG,LESSONS,NUMS,QS,MCQ,FORMULAS}',c);
const {FIG,LESSONS,NUMS,QS,MCQ,FORMULAS}=c.D;let bad=0;const no=(...a)=>{bad++;console.log('BAD',...a)};
const A=Object.fromEntries(cp.execSync('python -X utf8 checks/answers.py').toString().trim().split(/\r?\n/).map(l=>l.split(' ')));
const ids=LESSONS.map(l=>l.id);
for(const n of NUMS){const v=+A[n.key];if(!(Math.abs(v/n.ans-1)<.005))no(n.key,v,n.ans);if(!ids.includes(n.t))no('topic',n.key)}
for(const q of [...QS,...MCQ])if(!ids.includes(q.t))no('topic',q.q);
for(const q of QS)if(q.fig&&!FIG[q.fig])no('fig',q.fig);
for(const m of MCQ)if(new Set(m.o).size!==4)no('options',m.q);
for(const l of LESSONS)for(const m of l.html.matchAll(/\[\[(\w+)\]\]/g))if(!FIG[m[1]])no('fig',m[1]);
const all=[...LESSONS.map(l=>l.html+l.slip),...NUMS.flatMap(n=>[n.q,...n.s,n.note||'']),...QS.flatMap(q=>[q.q,q.a]),...MCQ.flatMap(m=>[m.q,...m.o,m.e]),...FORMULAS.flatMap(g=>g.rows.flat())];
for(const t of all)if((t.match(/\$/g)||[]).length%2)no('unbalanced $',t.slice(0,80));
console.log(LESSONS.length,'lessons',NUMS.length,'numericals',QS.length,'questions',MCQ.length,'mcq',Object.keys(FIG).length,'figures; problems:',bad);
