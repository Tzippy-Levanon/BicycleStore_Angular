export class Products{
    constructor( public ProdName: string, public CategoryId: number, public CompanyId: number, public ProdDesc: string,public Price: number,
         public QtyInInventory: number, public LastDateUpdate: Date, public CategoryName: string, public CompanyName: string ,public ProdId?: number, public Image?:string){}
}