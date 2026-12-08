import { Page, Locator, expect } from "@playwright/test";
import { waitFotLoading } from "../Utilities/commonFuntion";

export class Home {


    page : Page
    btnaddToCart: Locator
    txtValueCartcount: Locator
    txtvalueProductName: Locator


    constructor(page: Page) {

        this.page = page
        this.btnaddToCart = page.getByText(" Add To Cart")
        this.txtValueCartcount = page.locator("//button[@ routerlink='/dashboard/cart']/label")
        this.txtvalueProductName = page.locator("//div[@class='card-body']/h5/b")

    }

    async addAllProductsToCart() {

        let productsName: (string | null)[] = []
        await this.btnaddToCart.first().waitFor({ state: "visible", timeout: 5000 })
        let noOfProducts = await this.btnaddToCart.count()
        console.log(noOfProducts);


        for (let i = 0; i < noOfProducts; i++) {


            await this.btnaddToCart.nth(i).click()
            //await waitFotLoading(this.page)
            await this.txtValueCartcount.waitFor({state:"visible",timeout:5000})
            productsName.push(await this.txtvalueProductName.nth(i).textContent())
            await waitFotLoading(this.page)
            await expect(await this.txtValueCartcount.textContent()).toEqual((i + 1).toString())

        }

        expect(await this.txtValueCartcount.textContent()).toEqual(noOfProducts.toString())

        await this.txtValueCartcount.click()

        return productsName

    }



}