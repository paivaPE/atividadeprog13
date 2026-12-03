"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.excpemprestimonaoencontrado = exports.excpusuarioindisponivel = exports.excpitemnaoencontrado = exports.excpusuariobloqueado = exports.excpitemindisponivel = exports.exceptionbiblioteca = void 0;
class exceptionbiblioteca extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = "exceptionbiblioteca";
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.exceptionbiblioteca = exceptionbiblioteca;
class excpitemindisponivel extends exceptionbiblioteca {
    constructor() {
        super("Item indisponível para empréstimo.");
    }
}
exports.excpitemindisponivel = excpitemindisponivel;
class excpusuariobloqueado extends exceptionbiblioteca {
    constructor() {
        super("Usuário bloqueado para empréstimos.");
    }
}
exports.excpusuariobloqueado = excpusuariobloqueado;
class excpitemnaoencontrado extends exceptionbiblioteca {
    constructor(codigo) {
        super(`Item com código ${codigo} não encontrado.`);
    }
}
exports.excpitemnaoencontrado = excpitemnaoencontrado;
class excpusuarioindisponivel extends exceptionbiblioteca {
    constructor(matricula) {
        super(`Usuário com matrícula ${matricula} não encontrado.`);
    }
}
exports.excpusuarioindisponivel = excpusuarioindisponivel;
class excpemprestimonaoencontrado extends exceptionbiblioteca {
    constructor(codigo) {
        super(`Empréstimo para o item com código ${codigo} não encontrado.`);
    }
}
exports.excpemprestimonaoencontrado = excpemprestimonaoencontrado;
//# sourceMappingURL=exceptionbiblioteca.js.map