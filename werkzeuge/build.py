"""Baut aus der Spielquelle die Web-Version (index.html) und die App-Version (Kampfspiel.html).
Aufruf: python3 -I build.py"""
import base64, json, os
G = '/home/user/game/'
MX = '/home/user/mx/'
src = open(G + 'index.html').read()
import re, subprocess
def es5(m):
    js = subprocess.run(['node', '/home/user/bab/bs.js'], input=m.group(2), capture_output=True, text=True, check=True, cwd='/home/user/bab').stdout
    return m.group(1) + js + '</script>'
src = re.sub(r'(<script>)(.*?)</script>', es5, src, flags=re.S)
data = ''
if os.path.exists(MX + 'k1.glb') and os.path.exists(MX + 'anims.json'):
    b = base64.b64encode(open(MX + 'k1.glb', 'rb').read()).decode()
    a = open(MX + 'anims.json').read()
    data = '<script type="text/plain" id="mx-model">' + b + '</script>\n<script type="text/plain" id="mx-anims">' + a + '</script>'
web = src.replace('<!--MXDATA-->', data)
open(G + 'dist-index.html', 'w').write(web)
lib = lambda f: open(('/home/user/bab/es5-' + f) if os.path.exists('/home/user/bab/es5-' + f) else (G + f)).read()
app = web.replace('<script src="three.min.js"></script>', '<script>' + lib('three.min.js') + '</script>')
app = app.replace('<script src="GLTFLoader.js"></script>', '<script>' + lib('GLTFLoader.js') + '</script>')
app = app.replace('<script src="SkeletonUtils.js"></script>', '<script>' + lib('SkeletonUtils.js') + '</script>')
app = app.replace('<script src="three.min.js"></script>', '')
assert '<script src=' not in app
# Online-Modul nur als Text, wird erst bei Bedarf gestartet
app = app.replace('</body>', '<script type="text/plain" id="peersrc">' + lib('peerjs.min.js') + '</script>\n</body>')
open('/home/user/app/Kampfspiel/Kampfspiel.html', 'w').write(app)
print('web', len(web), 'app', len(app), 'mx', bool(data))
