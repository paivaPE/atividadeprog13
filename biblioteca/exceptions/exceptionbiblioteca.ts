export class exceptionbiblioteca extends Error {
    constructor(mensagem: string) {
        super(mensagem);
        this.name = "exceptionbiblioteca";
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class excpitemindisponivel extends exceptionbiblioteca {
    constructor() {
        super("Item indisponível para empréstimo.");
    }
}

export class excpusuariobloqueado extends exceptionbiblioteca {
    constructor() {
        super("Usuário bloqueado para empréstimos.");
    }
}

export class excpitemnaoencontrado extends exceptionbiblioteca {
    constructor(codigo: string) {
        super(`Item com código ${codigo} não encontrado.`);
    }
}

export class excpusuarioindisponivel extends exceptionbiblioteca {
    constructor(matricula: string) {
        super(`Usuário com matrícula ${matricula} não encontrado.`);
    }
}

export class excpemprestimonaoencontrado extends exceptionbiblioteca {
    constructor(codigo: string) {
        super(`Empréstimo para o item com código ${codigo} não encontrado.`);
    }
}
