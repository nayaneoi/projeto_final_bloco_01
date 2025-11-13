import { Produto } from "./Produto";

export class TipoProduto extends Produto{

    private _tipoproduto: string;

    constructor(codigo: number, nomeproduto: string, tamanho: string, preco: number, tipoproduto: string){
        super(codigo, nomeproduto, tamanho, preco)
        this._tipoproduto = tipoproduto;
    }


    public get tipoproduto (){
        return this._tipoproduto;
    }

    public set tipoproduto (tipoproduto: string){
        this._tipoproduto = tipoproduto;
    }





}