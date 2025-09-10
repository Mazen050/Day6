import { Routes } from '@angular/router';
import { UserCard } from './user-card/user-card';
import { main } from './main/main';
import { Mods } from './mods/mods';

export const routes: Routes = [
    {path:'',component:main},
    {path:'moderators',component: Mods},
    {path:'user/:id',component: UserCard}
];
