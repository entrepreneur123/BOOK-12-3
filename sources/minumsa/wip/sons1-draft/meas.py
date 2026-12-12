import re,sys,importlib.util
def load(f):
    sp=importlib.util.spec_from_file_location(f[:-3],f);m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m);return m.CH
def measure(ps):
    T=Q=0
    for p in ps:
        t=re.sub(r'⟪!?|⟫','',p)
        q=sum(len(m) for m in re.findall(r'⟦([^|⟧]*)\|[^⟧]*⟧',t))
        T+=len(re.sub(r'⟦([^|⟧]*)\|[^⟧]*⟧',r'\1',t));Q+=q
    return T,Q
chs=[]
for f in sys.argv[1:]: chs+=load(f)
tot=0
for i,c in enumerate(chs):
    T,Q=measure(c['p']); tot+=T
    nq=sum(p.count('⟦') for p in c['p']); nk=sum(p.count('⟪') for p in c['p'])
    print(i+1,c['t'],len(c['p']),'chars',T,'q%%%.0f'%(100*Q/T),'quotes',nq,'hl',nk,'note',len(c['note']))
print('total',tot)
