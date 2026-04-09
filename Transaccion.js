class Transaccion {
  constructor(tipo, monto, saldoResultante) {
    this.tipo            = tipo;
    this.monto           = monto;
    this.saldoResultante = saldoResultante;
    this.fecha           = new Date().toLocaleString();
  }

  toString() {
    return `[${this.fecha}] ${this.tipo}: $${this.monto} → Saldo: $${this.saldoResultante}`;
  }
}

class Usuario {
  #saldo;

  constructor(nombre, usuario, saldoInicial = 0) {
    this.nombre    = nombre;
    this.usuario   = usuario;
    this.#saldo    = saldoInicial;
    this.historial = [];
  }

  getSaldo() {
    return this.#saldo;
  }

  depositar(monto) {
    if (monto <= 0) throw new Error("El monto debe ser mayor a 0.");
    this.#saldo += monto;
    this.historial.push(new Transaccion("Depósito", monto, this.#saldo));
  }

  retirar(monto) {
    if (monto <= 0) throw new Error("El monto debe ser mayor a 0.");
    if (monto > this.#saldo) throw new Error("Saldo insuficiente.");
    this.#saldo -= monto;
    this.historial.push(new Transaccion("Retiro", monto, this.#saldo));
  }
}

class Cajero {
  #usuarios;
  #sesionActiva;

  constructor() {
    this.#usuarios     = [];
    this.#sesionActiva = null;
  }

  registrarUsuario(nombre, usuario, saldoInicial = 0) {
    const existe = this.#usuarios.find(u => u.usuario === usuario);
    if (existe) throw new Error("Ese usuario ya existe.");
    this.#usuarios.push(new Usuario(nombre, usuario, saldoInicial));
    console.log(`✅ Usuario "${nombre}" registrado.`);
  }

  iniciarSesion(usuario) {
    const encontrado = this.#usuarios.find(u => u.usuario === usuario);
    if (!encontrado) throw new Error("Usuario no encontrado.");
    this.#sesionActiva = encontrado;
    console.log(`👋 Bienvenido, ${this.#sesionActiva.nombre}!`);
  }

  cerrarSesion() {
    this.#verificarSesion();
    console.log(`👋 Hasta luego, ${this.#sesionActiva.nombre}.`);
    this.#sesionActiva = null;
  }

  consultarSaldo() {
    this.#verificarSesion();
    console.log(`💰 Saldo: $${this.#sesionActiva.getSaldo()}`);
  }

  depositar(monto) {
    this.#verificarSesion();
    this.#sesionActiva.depositar(monto);
    console.log(`✅ Depósito de $${monto} exitoso.`);
  }

  retirar(monto) {
    this.#verificarSesion();
    this.#sesionActiva.retirar(monto);
    console.log(`✅ Retiro de $${monto} exitoso.`);
  }

  verHistorial() {
    this.#verificarSesion();
    const h = this.#sesionActiva.historial;
    if (h.length === 0) { console.log("Sin movimientos."); return; }
    console.log("📋 Historial:");
    h.forEach(t => console.log(" →", t.toString()));
  }

  #verificarSesion() {
    if (!this.#sesionActiva) throw new Error("No hay sesión activa.");
  }
}

const cajero = new Cajero();

cajero.registrarUsuario("Carlos Pérez", "carlos123", 2000);
cajero.registrarUsuario("Ana Gómez",   "ana456",   500);

cajero.iniciarSesion("carlos123");
cajero.consultarSaldo();
cajero.depositar(1000);
cajero.retirar(500);
cajero.verHistorial();
cajero.cerrarSesion();

cajero.iniciarSesion("ana456");
cajero.consultarSaldo();
cajero.depositar(200);
cajero.verHistorial();
cajero.cerrarSesion();
