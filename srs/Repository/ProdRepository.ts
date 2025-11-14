import { Produto } from "../Model/Produto";

export interface ProdRepository{
    criarproduto(produto: Produto): void;
    listarproduto():void;
    buscarproduto(codigo: number): void;
    atualizar(codigo: Produto): void;
    deletar(codigo: number):void;

}


