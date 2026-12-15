
import{test} from '../fixtures/testfixtures'
import { expect } from '@playwright/test'
//import testdata from '../testdata/logindata.json' anotherway
import xlsx from 'xlsx'
import fs from 'fs'
let testdata = JSON.parse(fs.readFileSync('./testdata/logindata.json','utf-8'))


//u gave any name as testdata
const adminuid = process.env.ADMIN_USERNAME
const adminpwd = process.env.ADMIN_PASSWORD

let datafile = "testdata/Testdata.xlsx"
const wb = xlsx.readFile(datafile)
const ws1 = wb.Sheets["Login_Valid_Data"]
const ws2=wb.Sheets["Login_Invalid_Data"]

type testdata={
  tcid: string;
  uid: string;
  pwd: string;
}
const Login_Valid_Data=xlsx.utils.sheet_to_json<testdata>(ws1)
for(let data of Login_Valid_Data){

//this page only pass the constructor
test(`${data.tcid}: Admin login test with valid credentials`,async({page,loginPage,dashBoard})=>{
  console.log(adminuid)
 console.log(adminpwd) 
await page.goto('/')

await loginPage.login(adminuid,adminpwd)
//automatically elements will be created during runtime ie: constuctor
await expect(dashBoard.adminLink).toBeVisible()
    await dashBoard.logout()
})}
for(let data of testdata)
    {
//if u want to data from on array USING FOR OF LOOP
// if u want insert a variable value into the a String then use that string in  backtick(`) instead of single quote(') or double quote(")
const Login_Invalid_Data=xlsx.utils.sheet_to_json<testdata>(ws2)
for(let data of Login_Invalid_Data){
test(`${data.tcid}: Admin Login Test With Invalid Credentials`,async({page,loginPage})=>{
    await page.goto('/')

    await loginPage.login(data.uid,data.pwd)
    await expect(loginPage.errmsgElement).toContainText(/invalid/i)


})}
    }
