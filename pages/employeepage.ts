import { Page, Locator } from '@playwright/test'
export class EmployeePage{
    page:Page
    fnameElement:Locator
    lnameElement:Locator
     empidElement:Locator
    saveButton:Locator
    employeeListLink:Locator
    searchEmpIdElement:Locator
    serchButton:Locator
empTable:Locator
    constructor(page:Page){
        this.page=page
        this.fnameElement=this.page.locator('#firstName')
        this.lnameElement=this.page.locator('#lastName')
        this.empidElement=this.page.locator('#employeeId')
        this.saveButton=this.page.locator('#btnSave')
        this.employeeListLink=this.page.getByRole('link',{name:'Employee List'})
        this.searchEmpIdElement=this.page.locator('#empsearch_id')
        this.serchButton=this.page.locator('#searchBtn')
        this.empTable=this.page.locator('#resultTable')
    }
    async addEmployee(fname:string,lname:string):Promise<Boolean>{
        await this.fnameElement.fill(fname)
        await await this.lnameElement.fill(lname)
        let empId = await this.empidElement.inputValue()
        await this.saveButton.click()
        await this.employeeListLink.click()
        await this.searchEmpIdElement.fill(empId)
        await this.serchButton.click()  
        let rows=this.empTable.getByRole('row')
       let cols= rows.nth(1).getByRole('cell')
       if(await cols.nth(1).textContent()===empId)
        {
        return true

    }else{
        return false
    }
    }

}