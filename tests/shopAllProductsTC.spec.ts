import { expect, test } from "@playwright/test"
import { Login } from "../POM/login"
import data from "../testData/data.json"
import { Home } from "../POM/home"
import { Cart } from "../POM/cart"
import { Payment } from "../POM/payment"
import { Order } from "../POM/order"
import path from "path"
import fs from "fs"


test("Checkout all products", async ({ page }) => {

    let login = new Login(page)
    let home = new Home(page)
    let cart = new Cart(page)
    let payment = new Payment(page)
    let order = new Order(page)

    await login.loginToApplication(data.email, data.password, data.url)
    let productsName = await home.addAllProductsToCart()
    console.log(productsName);

    for (let i = 0; i < await cart.txtvalueProdName.count(); i++)
        expect(await cart.txtvalueProdName.nth(i).textContent()).toEqual(productsName[i])

    await cart.btnCheckout.click()
    await payment.btnPlaceorder.waitFor({ state: "visible", timeout: 5000 })

    await payment.makePaymentAndPlaceorder()

    await expect(order.orderConfirmMsg).toBeVisible({ timeout: 5000 })



    const [download] = await Promise.all([
        page.waitForEvent('download'),
        order.btnDownload.click()
    ]);


    if (!fs.existsSync(path.join(__dirname, '../downloads'))) {
        fs.mkdirSync(path.join(__dirname, '../downloads'), { recursive: true });
    }
    const filePath = path.join(__dirname, '../downloads', download.suggestedFilename());

    await download.saveAs(filePath);

})

