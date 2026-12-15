import{Locator, Page}from"@playwright/test"

export class LoginPage{
    //locatots(properties)
    page: Page
    uidElement:Locator
    pwdElement:Locator
    loginButton:Locator
    errmsgElement:Locator
   
    constructor(page:Page){
        this.page=page
        this.uidElement= this.page.locator("#txtUsername")
        this.pwdElement=this.page.locator("#txtPassword")
        //this.loginButton=this.page.getByRole('button',{name:'Login' })
        this.loginButton = this.page.locator('#btnLogin');
        this.errmsgElement=this.page.locator('#spanMessage')
       
    }
    //functions
async login(uid:string,pwd:string):Promise<void>{
   await this.uidElement.fill(uid) 
   await this.pwdElement.fill(pwd)
   await this.loginButton.click()
}

}
    

