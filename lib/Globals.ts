import { Page } from '@playwright/test';

export class Global{
    constructor(public page:Page){
        this.page=page;

    }
//Test data
 public url:string='https://ctcorphyd.com/SureshIT/login.php'
 public username:string="sureshit";
 public password:string='sureshit'
 public Firstname:string='Reshmitha'
 public Lastname:string='Repala'

 

//Test methods
public usertextbox:string="//input[@name='txtUserName']";
public passwordtextbox:string="//input[@name='txtPassword']";
public Submit:string="//input[@name='Submit']"
public frame_emp="//iframe[@id='rightMenu']"
public Add_emp="//input[@value='Add']"
public Firstname_emp="//input[@name='txtEmpFirstName']"
public Lastname_emp="//input[@name='txtEmpLastName']"
public save_emp="//input[@id='btnEdit']"
public dropdown: string = "//select[@name='loc_code']";
public location: string = "Emp. ID";
public search: string="//input[@name='loc_name']"
public search_button:string="//input[@value='Search']"
public checkbox: string="//input[@name='chkLocID[]']"
public delete_button: string = "//input[@value='Delete']"



}

