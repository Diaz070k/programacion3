import conexion
db = conexion.Conexion()

class crud_usuarios_usss090325:
    def consultar(self, filtro=""):
        sql = "SELECT * FROM usuarios_usss090325 WHERE usuario LIKE %s OR nombre LIKE %s ORDER BY idUsuario DESC"
        busqueda = f"%{filtro}%"
        return db.consultar(sql, (busqueda, busqueda))

    def login(self, user, password):
        sql = "SELECT * FROM usuarios_usss090325 WHERE usuario = %s AND clave = %s"
        resultado = db.consultar(sql, (user, password))
        if len(resultado) > 0:
            return True
        else:
            return False

    def administrar(self, info):
        try:
            operacion = info['accion']
            
            if operacion == 'nuevo':
                sql = "INSERT INTO usuarios_usss090325 (usuario, clave, nombre, direccion, telefono) VALUES (%s, %s, %s, %s, %s)"
                datos = (info['usuario'], info['clave'], info['nombre'], info['direccion'], info['telefono'])
                
            elif operacion == 'modificar':
                sql = "UPDATE usuarios_usss090325 SET usuario=%s, clave=%s, nombre=%s, direccion=%s, telefono=%s WHERE idUsuario=%s"
                datos = (info['usuario'], info['clave'], info['nombre'], info['direccion'], info['telefono'], info['idUsuario'])
                
            elif operacion == 'eliminar':
                sql = "DELETE FROM usuarios_usss090325 WHERE idUsuario=%s"
                datos = (info['idUsuario'],)
                
            else:
                return "Acción no reconocida"
                
            return db.ejecutar(sql, datos)
            
        except Exception as e:
            return f"Error en la operacion: {e}"