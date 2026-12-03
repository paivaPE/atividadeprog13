import { usuario } from "./usuario";
import { item } from "./item";

export class emprestimo {

    private dataemprestimo: Date;
    private dataprevdevolucao: Date;

    constructor(
        public usuario: usuario,
        public item: item
    ) {

        this.dataemprestimo = new Date();

        this.dataprevdevolucao = new Date();

        this.dataprevdevolucao.setDate(
            this.dataprevdevolucao.getDate() +
            item.prazoemprestimo()
        );

    }

    calculardatadevolucao(): Date {
        return this.dataprevdevolucao;
    }

    getDataemprestimo(): Date {
        return this.dataemprestimo;
    }

}