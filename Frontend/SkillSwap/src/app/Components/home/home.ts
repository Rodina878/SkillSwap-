import { Component, inject, OnInit, signal } from '@angular/core';
import { Auth } from '../../Services/auth';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private auth = inject(Auth);
  user = signal<any>(null);
  search = signal('');
menu = false;
  // بيانات تجريبية لحد ما نعمل الـ API بتاعها
  skills = [
    { name: 'Graphic Design', image: 'graphic.png', people: 12 },
    { name: 'Web Development', image: 'webdev.png', people: 18 },
    { name: 'Photography', image: 'photogra.png', people: 14 },
    { name: 'Languages', image: 'language.png', people: 20 },
  ];
  activities = [
    { icon: 'fa-right-left', text: 'You received a skill exchange request', time: '2 hours ago' },
    { icon: 'fa-comment-dots', text: 'New message from Ahmed', time: '3 hours ago' },
    { icon: 'fa-circle-check', text: 'Your request was accepted', time: '1 day ago' },
  ];

  ngOnInit() {
    this.auth.getMe().subscribe((res) => this.user.set(res.data));
  }

  filtered() {
    const term = this.search().trim().toLowerCase();
    return this.skills.filter((s) => s.name.toLowerCase().includes(term));
  }
}