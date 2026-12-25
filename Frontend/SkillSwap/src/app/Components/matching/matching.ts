import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Auth } from '../../Services/auth';

@Component({
  selector: 'app-matching',
  standalone: false,
  templateUrl: './matching.html',
  styleUrl: './matching.css',
})
export class Matching implements OnInit {
  private auth = inject(Auth);
  skill = inject(ActivatedRoute).snapshot.queryParamMap.get('skill') ?? '';
  users = signal<any[] | null>(null);

  ngOnInit() {
    this.auth.getMatches(this.skill).subscribe((res) => this.users.set(res.data));
  }
}
