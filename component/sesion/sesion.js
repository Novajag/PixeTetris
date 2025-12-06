let usuarioSesion = null;

export function iniciarSesion(usuario) {
  usuarioSesion = usuario;
}

export function obtenerSesion() {
  return usuarioSesion;
}

export function cerrarSesion() {
  usuarioSesion = null;
}
