export abstract class Produto {

    private _codigo: number;
    private _nomeproduto: string;
    private _tamanho: string;
    private _preco: number;


    constructor(codigo: number, nomeproduto: string, tamanho: string, preco: number){
        this._codigo = codigo;
        this._nomeproduto = nomeproduto;
        this._tamanho = tamanho;
        this._preco = preco;
    }

    public get codigo (){
        return this._codigo;
    }

    public set codigo (codigo: number){
        this._codigo = codigo;

    }

    public get nomeproduto (){
        return this._nomeproduto;
    }

    public set nomeproduto (nomeproduto: string){
        this._nomeproduto = nomeproduto;

    }

    public get tamanho (){
        return this._tamanho;
    }

    public set tamanho (tamanho: string){
        this._tamanho = tamanho;
    }

    public get preco (){
        return this._preco;
    }

    public set preco (preco: number){
        this._preco = preco;
    }

    public visualizar(): void{

        console.log("\n\n****************************************************************");
        console.log("Dados do Produto: ");
        console.log("****************************************************************");
        console.log("Código do Produto: " + this._codigo);
        console.log("Produto: " + this._nomeproduto);
        console.log("Tamanho: " + this._tamanho);
        console.log("Preço: " + this._preco.toFixed(2));
    }
}

