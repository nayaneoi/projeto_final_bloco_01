import { Produto } from "../Model/Produto";
import { TipoProduto } from "../Model/TipoProduto";
import { ProdRepository } from "../Repository/ProdRepository";

export class ProdController implements ProdRepository{

    private listaProdutos: Array<Produto> = new Array<Produto>();
    codigo: number = 0;

    criarproduto(codigo: number): void {
        this.listaProdutos.push(codigo);
        console.log("\nO Produto: " + codigo)
    }

    listarproduto(): void {
        for (let produto of this.listaProdutos){
            produto.visualizar()
        };
    }

    buscarproduto(codigo: number): void {
        let buscaProduto = this.buscarNoArray(codigo);

        if (buscaProduto != null){
            buscaProduto.visualizar();            
        }else
            console.log("\O Produto código: " + codigo + " não foi encontrado!");

    }
    
    atualizarproduto(codigo: number): void {
        throw new Error("Method not implemented.");
    }
    deletar(codigo: number): void {
        throw new Error("Method not implemented.");
    }


     /*Métodos Auxiliares*/

    //Gerar Número da Conta//
    public gerarCodigo(): number {
        return ++ this.codigo;
    }



    //Checa se uma Conta existe//
    public buscarNoArray(codigo: number): Produto | null{

        for (let produto of this.listaProdutos){
            if (produto.codigo === codigo)
                return produto;
        }

        return null;
    }





}    
        

