import{test} from '@playwright/test'
import { Genral } from '../lib/General'
 test('TC_002',async({page})=>{
    const obj=new Genral(page);
    const empId="4021"
    await obj.openApplication();
    await obj.login();
  
    await obj.selectLocation()
    await obj.searchfield(empId)
    await obj.deletefield(empId)
 })