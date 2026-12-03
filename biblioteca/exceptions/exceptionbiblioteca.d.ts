export declare class exceptionbiblioteca extends Error {
    constructor(mensagem: string);
}
export declare class excpitemindisponivel extends exceptionbiblioteca {
    constructor();
}
export declare class excpusuariobloqueado extends exceptionbiblioteca {
    constructor();
}
export declare class excpitemnaoencontrado extends exceptionbiblioteca {
    constructor(codigo: string);
}
export declare class excpusuarioindisponivel extends exceptionbiblioteca {
    constructor(matricula: string);
}
export declare class excpemprestimonaoencontrado extends exceptionbiblioteca {
    constructor(codigo: string);
}
//# sourceMappingURL=exceptionbiblioteca.d.ts.map