import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-card',
  imports: [],
  templateUrl: './user-card.html',
  styleUrl: './user-card.css'
})
export class UserCard implements OnInit {
  userid!:string|null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
      const id = this.route.snapshot.paramMap.get('id');
      this.userid = id;
  }
}
