export class Shopping{
    constructor(public CustId: number, public ShoppingDate: Date, public SumToPay:number,
         public CustomerName:string, public ShoppingId?: number, public Note?:string){}
}