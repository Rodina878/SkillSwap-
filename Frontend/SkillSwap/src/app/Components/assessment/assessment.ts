import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../Services/auth';

const group = (title: string, hint: string, icon: string, options: string[][]) => ({
  title,
  hint,
  icon,
  options: options.map(([name, optionIcon]) => ({ name, icon: optionIcon })),
  selected: new Set<string>(),
  hasOther: false,
  other: '',
});

@Component({
  selector: 'app-assessment',
  standalone: false,
  templateUrl: './assessment.html',
  styleUrl: './assessment.css',
})
export class Assessment {
  private auth = inject(Auth);
  private router = inject(Router);
  loading = signal(false);
  error = signal('');

  groups = [
    group('Your Current Skills', 'Select the skills you already have:', 'fa-gear', [
      ['Web Development', 'fa-code'],
      ['Graphic Design', 'fa-palette'],
      ['Photography', 'fa-camera'],
      ['Languages', 'fa-language'],
      ['Data Analysis', 'fa-chart-column'],
      ['Digital Marketing', 'fa-bullhorn'],
    ]),
    group('What Do You Want to Learn?', 'Select your learning interests:', 'fa-bullseye', [
      ['Web Development', 'fa-code'],
      ['Graphic Design', 'fa-palette'],
      ['Photography', 'fa-camera'],
      ['Languages', 'fa-language'],
      ['Data Analysis', 'fa-chart-column'],
      ['Digital Marketing', 'fa-bullhorn'],
    ]),
  ];

  toggle(set: Set<string>, name: string) {
    set.has(name) ? set.delete(name) : set.add(name);
  }

  save() {
    const [offered, wanted] = this.groups.map((g) => {
      const other = g.hasOther ? g.other.trim() : '';
      return other ? [...g.selected, other] : [...g.selected];
    });

    if (!offered.length || !wanted.length) {
      this.error.set('Choose at least one skill from each side.');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.auth.saveSkills(offered, wanted).subscribe({
      next: () => this.router.navigate(['/home']),
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.data ?? 'Cannot reach the server.');
      },
    });
  }
}
