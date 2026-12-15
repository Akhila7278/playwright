import{expect}from'@playwright/test';
import {test} from '../fixtures/testfixtures'
import {EmployeePage} from '../pages/employeepage';
 import employeedata  from '../testdata/empdata.json'

for(let data of employeedata){
    let tcid=data.tcid
    let fname=data.fname
    let lname=data.lname

test(`${tcid}: Employee reg test`,async({page,loginPage,dashBoard})=>{
await page.goto('/')

await loginPage.login("Admin","Qedge123!@#")


await dashBoard.gotoAddemployee()

const emp=new EmployeePage(page)

let res=await emp.addEmployee("Akhila","yugan")
expect(res).toBeTruthy()
await dashBoard.logout()
})
}