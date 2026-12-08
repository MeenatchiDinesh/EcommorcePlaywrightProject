import { Page,Locator } from "@playwright/test";

export class Order{


    orderConfirmMsg : Locator
    btnDownload : Locator

    constructor(page:Page){

        this.orderConfirmMsg = page.getByText(" Thankyou for the order. ")
        this.btnDownload = page.getByRole("button",{name:"Click To Download Order Details in CSV",exact:true})

    }


}