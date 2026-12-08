import { Page, Locator } from "@playwright/test";
import { waitFotLoading } from "../Utilities/commonFuntion";

export class Payment {

    page: Page
    txtCCV: Locator
    dropdownMonth: Locator
    dropdownDate: Locator
    txtCountry: Locator
    btnPlaceorder: Locator

    constructor(page: Page) {

        this.page = page
        this.txtCCV = page.locator("//div[text()='CVV Code ']/following-sibling::input")
        this.dropdownDate = page.locator("//div[text()='Expiry Date ']/following::select").first()
        this.dropdownMonth = page.locator("//div[text()='Expiry Date ']/following::select").nth(1)
        this.txtCountry = page.getByPlaceholder("Select Country")
        this.btnPlaceorder = page.getByText("Place Order ")


    }

    async makePaymentAndPlaceorder() {


        await this.txtCCV.fill("123")
        await this.txtCountry.type("India")
        await this.page.getByText(" India").nth(1).click()
        //await waitFotLoading(this.page)

        await this.dropdownDate.selectOption({ index: 5 })
        await this.dropdownMonth.selectOption({ value: "12" })

        await this.btnPlaceorder.click()


    }

}