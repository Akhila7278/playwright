import{Page,Locator} from '@playwright/test'

export class DashBoard
{
page:Page
adminLink:Locator
welcomelink:Locator
logoutlink:Locator
pimLink:Locator
addEmployeeLink:Locator
constructor(page:Page){
this.page = page
this.adminLink=this.page.getByRole('link',{name:'Admin',exact:true})
this.welcomelink=this.page.getByRole('link',{name:/welcome/i})
this.logoutlink=this.page.getByRole('link',{name:'Logout'})
this.pimLink=this.page.getByRole('link',{name:'PIM'})
this.addEmployeeLink=this.page.getByRole('link',{name:'Add Employee'})

}

async logout():Promise<void>{
    await this.page.waitForLoadState('load')
    await this.welcomelink.click()
    await this.logoutlink.click()
}
async gotoAddemployee():Promise<void>{
    await this.pimLink.click()
    await this.addEmployeeLink.click()

}

}
