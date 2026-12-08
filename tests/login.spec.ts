import {test} from "@playwright/test"
import { Login } from "../POM/login"
import data from "../testData/data.json"

test("Login to the application",async({page})=>{

    let login = new Login(page)

   await login.loginToApplication(data.email,data.password,data.url)


})