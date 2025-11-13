import readlinesync = require("readline-sync");
import { ProdController } from "./srs/Controller/ProdController";
import { TipoProduto } from "./srs/Model/TipoProduto";

export function main() {

    let produto: ProdController = new ProdController ();

    let opcao, codigo, preco: number;
    let tamanho: string;

    console.log

    //let pd1: TipoProduto = new TipoProduto(.(), 123, "Caneca Natalina", 30, "Caneca Personalizada"); produto.criarproduto(pd1);


    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                    CRIART'S                         ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar um Produto                     ");
        console.log("            2 - Listar todas os Produtos             ");
        console.log("            3 - Buscar Produto por código            ");
        console.log("            4 - Atualizar Dados do Produto           ");
        console.log("            5 - Apagar Produto                       ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            console.log("\nCRIART'S - Eternizando Sonhos em Canecas");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCriar um Produto\n\n");

                break;
            case 2:
                console.log("\n\nListar todas os Produtos\n\n");

                produto.listarproduto()

                break;
            case 3:
                console.log("\n\nBuscar Produto por código\n\n");

                break;
            case 4:
                console.log("\n\nAtualizar Dados do Produto\n\n");

                break;
            case 5:
                console.log("\n\nApagar Produto\n\n");

                break;
            default:
                console.log("\nOpção Inválida!\n");

                break;
        }
    }

}

/* Função com os dados da pessoa desenvolvedora */

export function sobre(): void {
    console.log("\n***********************************************************");
    console.log("Projeto Desenvolvido por: Nayane Rodrigues Matos Santos Oi   ");
    console.log("nayane_rms@hotmail.com                                       ");
    console.log("https://github.com/nayaneoi                                  ");
    console.log("*************************************************************");
}

main();