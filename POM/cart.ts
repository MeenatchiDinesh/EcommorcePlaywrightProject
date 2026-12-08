
import { Page,Locator } from "@playwright/test";

export class Cart{

txtvalueProdName : Locator
btnCheckout : Locator


constructor(page:Page){

    this.txtvalueProdName = page.locator("//div[@class='cartSection']/h3")
    this.btnCheckout = page.locator("//button[text()='Checkout']")
    
}


 
} 