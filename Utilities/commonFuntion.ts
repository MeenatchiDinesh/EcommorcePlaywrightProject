import { Page,Locator } from "@playwright/test";

export async function waitFotLoading(page:Page) {

    await page.waitForTimeout(3000)
    
} 