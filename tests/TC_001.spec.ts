import{test} from'@playwright/test'
import { Genral } from '../lib/General'
test('TC001',async({page})=>{
    const obj=new Genral(page)
     await obj.openApplication()
     


})