import { Produto } from "../Model/Produto";

export interface ProdRepository{
    criarproduto(codigo: number): void;
    listarproduto():void;
    buscarproduto(codigo: number): void;
    atualizarproduto(codigo: number): void;
    deletar(codigo: number):void;

}


