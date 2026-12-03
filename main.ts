import { biblioteca } from "./biblioteca/services/biblioteca";
import { usuario } from "./biblioteca/models/usuario";
import { livro } from "./biblioteca/models/livro";
import { dvd } from "./biblioteca/models/dvd";
import { periodico } from "./biblioteca/models/periodico";
import { equipamento } from "./biblioteca/models/equipamento";

import {
    excpitemindisponivel,
    excpusuariobloqueado,
    excpitemnaoencontrado,
    excpusuarioindisponivel
} from "./biblioteca/exceptions/exceptionbiblioteca";

const bibli = new biblioteca();

const aluno1 = new usuario("2024-123", "João");
const aluno2 = new usuario("2024-456", "Maria", true);

bibli.cadastrarusuario(aluno1);
bibli.cadastrarusuario(aluno2);

const livro1 = new livro("001", "Clean Code");
const dvd1 = new dvd("002", "Interestelar");
const periodico1 = new periodico("003", "Revista de Tecnologia");
const equipamento1 = new equipamento("004", "Calculadora");

bibli.cadastraritem(livro1);
bibli.cadastraritem(dvd1);
bibli.cadastraritem(periodico1);
bibli.cadastraritem(equipamento1);

try {
    bibli.emprestar("2024-123", "001");
} catch (erro) {
    if (erro instanceof excpusuarioindisponivel ||
        erro instanceof excpitemnaoencontrado ||
        erro instanceof excpusuariobloqueado ||
        erro instanceof excpitemindisponivel) {
        console.log(erro.message);
    }
}

try {
    bibli.emprestar("2024-123", "001");
} catch (erro) {
    if (erro instanceof excpitemindisponivel) {
        console.log(erro.message);
    }
}

try {
    bibli.emprestar("9999", "001");
} catch (erro) {
    if (erro instanceof excpusuarioindisponivel) {
        console.log(erro.message);
    }
}

try {
    bibli.emprestar("2024-456", "002");
} catch (erro) {
    if (erro instanceof excpusuariobloqueado) {
        console.log(erro.message);
    }
}

try {
    bibli.emprestar("2024-123", "999");
} catch (erro) {
    if (erro instanceof excpitemnaoencontrado) {
        console.log(erro.message);
    }
}

try {
    bibli.devolver("001");
} catch (erro) {
    if (erro instanceof excpitemnaoencontrado) {
        console.log(erro.message);
    }
}

console.log("Itens disponíveis:");

bibli.itensdisponiveis().forEach(item => {
    console.log(item.getCodigo(), "-", item.getTitulo());
});