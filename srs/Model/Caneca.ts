import { Produto } from "./Produto";

export class Caneca extends Produto{

    private _material: string;

    constructor(codigo: number, nomeproduto: string, tamanho: string, preco: number, material: string){
        super(codigo, nomeproduto, tamanho, preco)
        this._material = material;
    }


    public get material (){
        return this._material;
    }

    public set material (material: string){
        this._material = material;
    }





}