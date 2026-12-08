
import {Page ,Locator} from "@playwright/test"
 

export class Login{

 page : Page
 txtUsername : Locator 
 txtPassword : Locator
 btnLogin : Locator

 constructor(page:Page){

    this.page = page
    this.txtUsername = page.getByPlaceholder("email@example.com")
    this.txtPassword = page.getByPlaceholder("enter your passsword")
    this.btnLogin = page.locator("#login")
    

 }
 

async loginToApplication(username:string,passsword:string,url:string){


    await this.page.goto(url,{waitUntil:"domcontentloaded"})
    await this.txtUsername.fill(username)
    await this.txtPassword.fill(passsword)
    await this.btnLogin.click()


}

}