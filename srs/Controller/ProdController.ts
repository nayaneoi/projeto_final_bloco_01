import { Produto } from "../Model/Produto";
import { Caneca } from "../Model/Caneca";
import { ProdRepository } from "../Repository/ProdRepository";

export class ProdController implements ProdRepository{

    private listaProdutos: Array<Produto> = new Array<Produto>();
    codigo: number = 0;

    criarproduto(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log("\nO Produto: " + produto.codigo + " foi criado com sucesso!");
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
    
    atualizar(codigo: Produto): void {
        let buscaProduto = this.buscarNoArray(codigo.codigo);

        if (buscaProduto != null){
            this.listaProdutos[this.listaProdutos.indexOf(buscaProduto)] = codigo;
        console.log("\nO Produto: " + codigo.codigo + " foi atualizado com sucesso!!");
        }else
            console.log("\nO produto: " + codigo.codigo + " não foi encontrado!" )
    }
    deletar(codigo: number): void {
        let buscaProduto = this.buscarNoArray(codigo);

        if (buscaProduto != null){
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscaProduto),1);
            console.log("\nO Produto: " + codigo + " foi deletado com sucesso!");
        }else
            console.log("\nO Produto: " + codigo + " não foi encontrado!");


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
        

