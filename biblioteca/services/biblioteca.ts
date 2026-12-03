import { usuario } from "../models/usuario";
import { item } from "../models/item";
import { emprestimo } from "../models/emprestimo";

import {
    excpitemindisponivel,
    excpusuariobloqueado,
    excpitemnaoencontrado,
    excpusuarioindisponivel,
    excpemprestimonaoencontrado
} from "../exceptions/exceptionbiblioteca";


export class biblioteca {

    private usuarios: usuario[] = [];
    private itens: item[] = [];
    private emprestimos: emprestimo[] = [];


    cadastrarusuario(novousuario: usuario): void {
        this.usuarios.push(novousuario);
        console.log("Usuário cadastrado com sucesso!");
    }


    cadastraritem(novoitem: item): void {
        this.itens.push(novoitem);
        console.log("Item cadastrado com sucesso!");
    }


    emprestar(matricula: string, codigo: string): void {

        const usuarioencontrado = this.usuarios.find(
            u => u.getMatricula() === matricula
        );

        if (!usuarioencontrado) {
            throw new excpusuarioindisponivel(matricula);
        }

        const itemencontrado = this.itens.find(
            i => i.getCodigo() === codigo
        );

        if (!itemencontrado) {
            throw new excpitemnaoencontrado(codigo);
        }

        if (usuarioencontrado.estaBloqueado()) {
            throw new excpusuariobloqueado();
        }

        if (!itemencontrado.sedisponivel()) {
            throw new excpitemindisponivel();
        }

        itemencontrado.marcarcomoemprestado();

        const novoemprestimo = new emprestimo(
            usuarioencontrado,
            itemencontrado
        );

        this.emprestimos.push(novoemprestimo);

        console.log("Empréstimo realizado com sucesso!");

        console.log(
            "Data prevista para devolução:",
            novoemprestimo.calculardatadevolucao().toLocaleDateString("pt-BR")
        );
    }


    devolver(codigo: string): void {
        const emprestimoencontrado = this.emprestimos.find(
            e => e.item.getCodigo() === codigo
        );

        if (!emprestimoencontrado) {
            const itemexiste = this.itens.some(
                i => i.getCodigo() === codigo
            );

            if (!itemexiste) {
                throw new excpitemnaoencontrado(codigo);
            }

            throw new excpemprestimonaoencontrado(codigo);
        }

        emprestimoencontrado.item.marcarcomodevolvido();
        this.emprestimos = this.emprestimos.filter(
            e => e !== emprestimoencontrado
        );

        console.log("Devolução realizada com sucesso!");
    }


    itensdisponiveis(): item[] {

        return this.itens.filter(
            i => i.sedisponivel()
        );

    }

}