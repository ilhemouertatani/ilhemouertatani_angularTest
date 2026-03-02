
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ListresComponent } from './list-res/list-res.component';
import { HomeComponent } from './home/home.component';
import { UpdateResComponent } from './update-res/update-res.component';
import { AddresComponent } from './add-res/add-res.component';
import { DetailsResComponent } from './detail-res/detail-res.component';


const routes: Routes = [
  {path :'',redirectTo:'Home',pathMatch:'full'},
{path:'Home',component:HomeComponent},
{path:'listres',component:ListresComponent},
{path:'ajouter',component:AddresComponent},
{path:'update/:id',component:UpdateResComponent},
{path : 'detail/:id', component: DetailsResComponent}
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }