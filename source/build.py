import base64,re,os
h=open('shell.html').read()
h=h.replace('/*CSS*/',open('styles.css').read()).replace('/*DATA*/',open('data.js').read()).replace('/*APP*/',open('app.js').read()+'\n'+open('review.js').read())
def rep(m):
    n=m.group(1); p='img/'+n+('.png' if os.path.exists('img/'+n+'.png') else '.jpg')
    mt='image/png' if p.endswith('png') else 'image/jpeg'
    return 'data:%s;base64,%s'%(mt,base64.b64encode(open(p,'rb').read()).decode())
h=re.sub(r'__IMG_([a-z0-9-]+)__',rep,h)
open('../index.html','w').write(h)
print(len(h)//1024,'KB')
