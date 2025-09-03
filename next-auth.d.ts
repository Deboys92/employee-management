export interface Employee{
    _id:string;
    fisrt_name:string;
    second_name:string;
    email:string;
    role:'admin'|'satff';
    created_by:string;
    created_at:string;
    update_at:string;
}

export interface createEmployeeData{
     fisrt_name:string;
    second_name:string;
    email:string;
    role:'admin'|'satff';
}

