import {Global} from './Globals'
import { expect } from '@playwright/test'
export class Genral extends Global{
      //*****************Use-defined : Reusable Methods / Functions *********************** */
      async openApplication(){
        await this.page.goto(this.url);
        console.log("App opened")
      }
      async login(){
        
    await this.page.locator(this.usertextbox).fill(this.username);
        await this.page.locator(this.passwordtextbox).fill(this.password)
        await this.page.locator(this.Submit).click()
      }
      async AddEmployee(){
        const frame=this.page.frameLocator(this.frame_emp)
        await frame.locator(this.Add_emp).click()
        await frame.locator(this.Firstname_emp).fill(this.Firstname)
        await frame.locator(this.Lastname_emp).fill(this.Lastname)
        await frame.locator(this.save_emp).click()
      }
  async selectLocation() {
   const frame = this.page.frameLocator(this.frame_emp);
   await frame.locator(this.dropdown).selectOption(this.location);
}

 async searchfield(value:string) {
   const frame = this.page.frameLocator(this.frame_emp);
   await frame.locator(this.search).fill(value);
   await frame.locator(this.search_button).click()
   console.log("Clicked")
}


async deletefield(value:string) {
   const frame = this.page.frameLocator(this.frame_emp);

   await frame.locator(
      `//tr[td[normalize-space()='${value}']]//input[@name='chkLocID[]']`
   ).check();

   this.page.once('dialog', dialog => dialog.accept());
   await frame.locator(this.delete_button).click();

   // Verify the row is GONE — this catches silent failures
   await expect(
      frame.locator(`//td[normalize-space()='${value}']`)
   ).toHaveCount(0, { timeout: 5000 });

   console.log(value + " deleted successfully");
}

      }
