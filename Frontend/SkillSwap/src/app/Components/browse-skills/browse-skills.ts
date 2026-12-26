import { Component } from '@angular/core';

@Component({
  selector: 'app-browse-skills',
  standalone: false,
  styleUrl: './browse-skills.css',
  templateUrl: './browse-skills.html',
})
export class BrowseSkills {
  menu = [
    { name: 'Home', icon: 'house', link: '/home' },
    { name: 'Browse Skills', icon: 'search', link: '/skills' },
    { name: 'My Profile', icon: 'person', link: null },
    { name: 'Messages', icon: 'chat-dots', link: null },
    { name: 'My Requests', icon: 'arrow-left-right', link: null },
    { name: 'Notifications', icon: 'bell', link: null },
    { name: 'Settings', icon: 'gear', link: null },
  ];

  categories = ['All', 'Design & Creative', 'Programming & Tech', 'Languages',
    'Photography & Video', 'Writing & Translation', 'Business & Marketing'];

  skills = [
    { id: 1, name: 'Graphic Design', category: 'Design & Creative',  image: '/images/design.jpg'},
    { id: 2, name: 'Python Programming', category: 'Programming & Tech', image: '' },
    { id: 3, name: 'Language Exchange (Spanish)', category: 'Languages', image: 'spanish' },
    { id: 4, name: 'Portrait Photography', category: 'Photography & Video', image: 'photo' },
    { id: 5, name: 'Video Editing & Motion', category: 'Photography & Video', image: 'video' },
    { id: 6, name: 'UI/UX Design', category: 'Design & Creative', image: 'uiux' },
    { id: 7, name: 'Digital Marketing', category: 'Business & Marketing', image: 'marketing' },
    { id: 8, name: 'Copywriting', category: 'Writing & Translation', image: 'copy' },
  ];

  search = '';
  selected = 'All';

  get filtered() {
    return this.skills.filter(s =>
      (this.selected === 'All' || s.category === this.selected) &&
      s.name.toLowerCase().includes(this.search.toLowerCase()));
  }
}
