from http.server import HTTPServer, SimpleHTTPRequestHandler
from urllib import parse
from urllib.parse import urlparse, parse_qs
import json
import os
from crud_usuarios_usss090325 import crud_usuarios_usss090325

crudUsuarios = crud_usuarios_usss090325()

RUTA_BASE = os.path.dirname(os.path.abspath(__file__))
RUTA_FRONTEND = os.path.join(RUTA_BASE, '..', 'frontend')

class ServidorApp(SimpleHTTPRequestHandler):
    def _json(self, obj):
        self.send_response(200)
        self.send_header("Content-type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(obj, default=str).encode("utf-8"))

    def do_POST(self):
        largo = int(self.headers.get('Content-Length', 0))
        datos = self.rfile.read(largo).decode("utf-8")
        datos = parse.unquote(datos)
        datos = json.loads(datos)

        if self.path == "/auth":
            exito = crudUsuarios.login(datos['usuario'], datos['clave'])
            self._json({'msg': 'ok' if exito else 'error'})
        
        elif self.path == "/usuarios":
            resultado = crudUsuarios.administrar(datos)
            self._json({'msg': resultado})

    def do_GET(self):
        urlParse = urlparse(self.path)
        qs = parse_qs(urlParse.query)
        buscar = qs.get('buscar', [''])[0]

        if urlParse.path == "/usuarios":
            self._json(crudUsuarios.consultar(buscar))
        else:
            return SimpleHTTPRequestHandler.do_GET(self)


if __name__ == "__main__":
    os.chdir(RUTA_FRONTEND)
    
    print("Servidor de tu amigo en: http://localhost:8080")
    HTTPServer(('localhost', 8080), ServidorApp).serve_forever()