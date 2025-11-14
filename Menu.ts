import readlinesync = require("readline-sync");
import { ProdController } from "./srs/Controller/ProdController";
import { Caneca } from "./srs/Model/Caneca";

export function main() {

    let produtos: ProdController = new ProdController ();

    let opcao, codigo, preco: number;
    let tamanho, nomeproduto, tipo: string;

    console.log

    let pd1: Caneca = new Caneca(123,"Caneca Natalina", "G", 35, "Caneca Personalizada");
    produtos.gerarCodigo();

    let pd2: Caneca = new Caneca(produtos.gerarCodigo(), "Caneca dia dos professores", "M", 25, "Vidro"); 
    produtos.gerarCodigo();

    produtos.listarproduto();


    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                    CRIART'S                         ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar um Produto                     ");
        console.log("            2 - Listar todos os Produtos             ");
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

                console.log("Digite o nome do Produto: ");
                nomeproduto = readlinesync.question("");

                console.log("Digite o tipo do Produto:  ");
                tipo = readlinesync.question("");

                console.log("Digite  o tamanho do Produto: ");
                tamanho = readlinesync.question("");

                console.log("Digite o preço do Produto: ");


                break;
            case 2:
                console.log("\n\nListar todos os Produtos\n\n");

                produtos.listarproduto()

                break;
            case 3:
                console.log("\n\nBuscar Produto por código\n\n");
                console.log("Digire o código do Produto: ");
                codigo = readlinesync.questionInt("");
                produtos.buscarproduto(codigo);

                break;
            case 4:
                console.log("\n\nAtualizar Dados do Produto\n\n");
                console.log("Digite o código do Produto: ")
                codigo = readlinesync.questionInt("");

                let produto = produtos.buscarNoArray(codigo);

                if (produto !=null){
                    console.log("Digite o nome do Produto: ");
                    nomeproduto = readlinesync.question("");

                    console.log("Digite o tipo de produto: ");
                    tipo = readlinesync.question("");

                    console.log("Digite o tamanho do Produto: ");
                    tamanho = readlinesync.question("");

                    console.log("Digite o preço do Produto: ");
                    preco = readlinesync.questionFloat("");
                }


                break;
            case 5:
                console.log("\n\nApagar Produto\n\n");
                console.log("Digite o código do Produto: ");
                codigo = readlinesync.questionInt("");
                produtos.deletar(codigo);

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