import{test as base,expect}from'@playwright/test';
import{LoginPage} from '../pages/loginpage'
import { DashBoard } from '../pages/dashboard';

//predefined keyword avalible in ts...use to specify custom fixtures
type myFixtures={
// fixture name
    loginPage: LoginPage
    dashBoard:DashBoard
}
//extend means add 
//use is a function to use custom fixture in base
//testcase give any name
//i want use in test then we written use
export const test = base.extend<myFixtures>({
    //lp is a page property of type LoginPage
    loginPage:async({page},use)=>{
        const loginPage=new LoginPage(page)
        await use(loginPage)
    },
    dashBoard:async({page},use)=>{
        const dashBoard=new DashBoard(page)
        await use(dashBoard)
    }
})