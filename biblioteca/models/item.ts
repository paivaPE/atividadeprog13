import { emprestar } from "../interfaces/emprestar";

export abstract class item implements emprestar {

    constructor(
        private codigo: string,
        private titulo: string,
        private disponivel: boolean = true
    ) {}

    getCodigo(): string {
        return this.codigo;
    }

    getTitulo(): string {
        return this.titulo;
    }

    sedisponivel(): boolean {
        return this.disponivel;
    }

    marcarcomoemprestado(): void {
        this.disponivel = false;
    }

    marcarcomodevolvido(): void {
        this.disponivel = true;
    }

    abstract prazoemprestimo(): number;
}