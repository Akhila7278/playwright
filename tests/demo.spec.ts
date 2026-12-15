//playwright test plus customfxtures

import {test} from '../fixtures/testfixtures'
test('Demo test',async({loginPage})=>{
    
 await loginPage.login("Admin","Qedge123!@#")   
})
