import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface Member {
  id: number;
  skillId: number;
  name: string;
  title: string;
  rating: number;
  reviews: number;
  online: boolean;
  wants: string;
  offers: string[];
  description: string;
  experience: string;
  swaps: number;
  level: string;
  exchangeType: string;
}

@Component({
  selector: 'app-member-profile',
  standalone: false,
  styleUrl: './member-profile.css',
  templateUrl: './member-profile.html',
})
export class MemberProfile {

  route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));

  responseTime = '< 2 hours';

  reviewsList = [
    { name: 'Liam K.', rating: 5, text: 'Amazing! Taught me the basics in 2 sessions and helped me redesign my layout.' },
    { name: 'Sarah M.', rating: 5, text: 'Very patient and structured. Learned so much from them.' }
  ];

  firstLetter(name: string): string {
    return name.charAt(0).toUpperCase();
  }

  allMembers: Member[] = [
    { id: 10, skillId: 1, name: 'Sara Ahmed', title: 'Senior Graphic Designer', rating: 4.9, reviews: 25, online: true, wants: 'Web Development', offers: ['Graphic Design', 'Figma', 'Brand Identity'], description: 'Specialist in branding, logo design and Adobe Illustrator.', experience: '3+ years experience', swaps: 20, level: 'Expert', exchangeType: 'Online' },
    { id: 11, skillId: 1, name: 'Omar Hassan', title: 'UI & Brand Designer', rating: 4.8, reviews: 26, online: true, wants: 'Photography & Video', offers: ['Graphic Design', 'Photoshop', 'Typography'], description: 'Passionate about typography, posters and Photoshop.', experience: '3+ years experience', swaps: 21, level: 'Advanced', exchangeType: 'In Person' },
    { id: 12, skillId: 1, name: 'Mona Ali', title: 'Visual Artist & Illustrator', rating: 5.0, reviews: 27, online: true, wants: 'Python & Coding', offers: ['Graphic Design', 'Illustration', 'Drawing'], description: 'Can teach vector art, branding and packaging.', experience: '3+ years experience', swaps: 22, level: 'Expert', exchangeType: 'Online' },
    { id: 15, skillId: 2, name: 'Mona Mostafa', title: 'Python Developer', rating: 5.0, reviews: 30, online: true, wants: 'UI/UX Design', offers: ['Python', 'Programming', 'OOP'], description: 'Can teach Python fundamentals and problem solving.', experience: '3+ years experience', swaps: 25, level: 'Expert', exchangeType: 'In Person' },
    { id: 16, skillId: 2, name: 'Ahmed Samir', title: 'Backend Developer', rating: 4.8, reviews: 31, online: true, wants: 'Graphic Design', offers: ['JavaScript', 'Node.js', 'Programming'], description: 'Backend developer interested in APIs and databases.', experience: '3+ years experience', swaps: 26, level: 'Advanced', exchangeType: 'Online' },
    { id: 17, skillId: 2, name: 'Hana Mahmoud', title: 'Software Developer', rating: 4.9, reviews: 32, online: false, wants: 'English', offers: ['C++', 'Python', 'Algorithms'], description: 'Enjoys explaining programming basics.', experience: '3+ years experience', swaps: 27, level: 'Advanced', exchangeType: 'In Person' },
    { id: 20, skillId: 3, name: 'Salwa Shady', title: 'UI/UX Designer', rating: 4.9, reviews: 35, online: true, wants: 'Frontend Development', offers: ['UI/UX Design', 'Figma', 'Wireframing'], description: 'Interested in user research and creating useful digital experiences.', experience: '3+ years experience', swaps: 30, level: 'Advanced', exchangeType: 'Online' },
    { id: 21, skillId: 3, name: 'Malak Samir', title: 'Product Designer', rating: 4.8, reviews: 36, online: true, wants: 'Python', offers: ['UI/UX Design', 'Prototyping', 'Design Thinking'], description: 'Focuses on product design and user experience.', experience: '3+ years experience', swaps: 31, level: 'Expert', exchangeType: 'In Person' },
    { id: 22, skillId: 3, name: 'Karim Adel', title: 'UX Researcher', rating: 4.7, reviews: 37, online: false, wants: 'Photography', offers: ['UX Research', 'Personas', 'User Testing'], description: 'Can teach research methods and usability testing.', experience: '3+ years experience', swaps: 32, level: 'Advanced', exchangeType: 'Online' },
    { id: 25, skillId: 4, name: 'Ali Hassan', title: 'Frontend Developer', rating: 4.8, reviews: 40, online: true, wants: 'Graphic Design', offers: ['HTML', 'CSS', 'JavaScript'], description: 'Builds responsive websites and interfaces.', experience: '3+ years experience', swaps: 35, level: 'Expert', exchangeType: 'In Person' },
    { id: 26, skillId: 4, name: 'Farida Tarek', title: 'Angular Developer', rating: 5.0, reviews: 41, online: true, wants: 'Photography', offers: ['Angular', 'TypeScript', 'Bootstrap'], description: 'Can teach Angular fundamentals and components.', experience: '3+ years experience', swaps: 36, level: 'Advanced', exchangeType: 'Online' },
    { id: 27, skillId: 4, name: 'Youssef Ali', title: 'React Developer', rating: 4.9, reviews: 42, online: false, wants: 'UI/UX Design', offers: ['React', 'JavaScript', 'CSS'], description: 'Enjoys building interactive web applications.', experience: '3+ years experience', swaps: 37, level: 'Advanced', exchangeType: 'In Person' },
    { id: 30, skillId: 5, name: 'Laila Ashraf', title: 'Professional Photographer', rating: 4.9, reviews: 45, online: true, wants: 'UI/UX Design', offers: ['Photography', 'Portraits', 'Lighting'], description: 'Professional in portrait photography.', experience: '3+ years experience', swaps: 40, level: 'Expert', exchangeType: 'Online' },
    { id: 31, skillId: 5, name: 'Adam Mostafa', title: 'Portrait Photographer', rating: 4.8, reviews: 46, online: true, wants: 'English', offers: ['Portrait Photography', 'Editing'], description: 'Enjoys teaching camera basics and composition.', experience: '3+ years experience', swaps: 41, level: 'Advanced', exchangeType: 'In Person' },
    { id: 32, skillId: 5, name: 'Jana Khaled', title: 'Product Photographer', rating: 4.7, reviews: 47, online: false, wants: 'Programming', offers: ['Product Photography', 'Lighting'], description: 'Creates professional product photos.', experience: '3+ years experience', swaps: 42, level: 'Advanced', exchangeType: 'Online' },
    { id: 35, skillId: 6, name: 'Aya Mohamed', title: 'English Teacher', rating: 5.0, reviews: 50, online: true, wants: 'UI/UX Design', offers: ['English', 'Grammar', 'Speaking'], description: 'Helps beginners improve their English.', experience: '3+ years experience', swaps: 45, level: 'Expert', exchangeType: 'In Person' },
    { id: 36, skillId: 6, name: 'Mahmoud Ali', title: 'English Conversation Coach', rating: 4.8, reviews: 51, online: true, wants: 'Programming', offers: ['English', 'Conversation', 'Pronunciation'], description: 'Focuses on daily English conversations.', experience: '3+ years experience', swaps: 46, level: 'Advanced', exchangeType: 'Online' },
    { id: 37, skillId: 6, name: 'Salma Hassan', title: 'English Tutor', rating: 4.9, reviews: 52, online: false, wants: 'Graphic Design', offers: ['English', 'Writing', 'Grammar'], description: 'Enjoys teaching English in simple ways.', experience: '3+ years experience', swaps: 47, level: 'Advanced', exchangeType: 'In Person' },
    { id: 40, skillId: 7, name: 'Mostafa Nabil', title: 'Digital Marketer', rating: 4.9, reviews: 55, online: true, wants: 'Graphic Design', offers: ['Digital Marketing', 'SEO', 'Content'], description: 'Experienced in online marketing strategies.', experience: '3+ years experience', swaps: 50, level: 'Expert', exchangeType: 'Online' },
    { id: 41, skillId: 7, name: 'Reem Wael', title: 'Social Media Manager', rating: 4.7, reviews: 56, online: true, wants: 'Web Development', offers: ['Social Media', 'Marketing'], description: 'Can teach social media management.', experience: '3+ years experience', swaps: 51, level: 'Advanced', exchangeType: 'In Person' },
    { id: 42, skillId: 7, name: 'Mariam Samir', title: 'SEO Specialist', rating: 4.8, reviews: 57, online: false, wants: 'Photography', offers: ['SEO', 'Digital Marketing'], description: 'Focuses on search engine optimization.', experience: '3+ years experience', swaps: 52, level: 'Advanced', exchangeType: 'Online' },
    { id: 45, skillId: 8, name: 'Ziad Hany', title: 'Video Editor', rating: 4.8, reviews: 60, online: true, wants: 'Photography', offers: ['Video Editing', 'Premiere Pro'], description: 'Can teach video editing basics.', experience: '3+ years experience', swaps: 55, level: 'Advanced', exchangeType: 'Online' },
    { id: 46, skillId: 8, name: 'Menna Adel', title: 'Motion Graphics Designer', rating: 4.9, reviews: 61, online: true, wants: 'Python', offers: ['After Effects', 'Motion Graphics'], description: 'Creates animations and motion graphics.', experience: '3+ years experience', swaps: 56, level: 'Expert', exchangeType: 'In Person' },
    { id: 47, skillId: 8, name: 'Omar Khaled', title: 'Content Editor', rating: 4.7, reviews: 62, online: false, wants: 'English', offers: ['Video Editing', 'Content Creation'], description: 'Enjoys editing social media videos.', experience: '3+ years experience', swaps: 57, level: 'Intermediate', exchangeType: 'Online' },
    { id: 50, skillId: 9, name: 'Khaled Mostafa', title: 'Full Stack Developer', rating: 4.9, reviews: 65, online: true, wants: 'Photography', offers: ['HTML', 'CSS', 'Node.js'], description: 'Builds complete web applications.', experience: '3+ years experience', swaps: 60, level: 'Expert', exchangeType: 'In Person' },
    { id: 51, skillId: 9, name: 'Hana Adel', title: 'Web Developer', rating: 4.8, reviews: 66, online: true, wants: 'English', offers: ['Web Development', 'JavaScript'], description: 'Enjoys teaching web development basics.', experience: '3+ years experience', swaps: 61, level: 'Advanced', exchangeType: 'Online' },
    { id: 52, skillId: 9, name: 'Nour Ali', title: 'Backend Engineer', rating: 4.7, reviews: 67, online: false, wants: 'UI/UX Design', offers: ['Node.js', 'Express', 'MongoDB'], description: 'Specialized in backend APIs.', experience: '3+ years experience', swaps: 62, level: 'Advanced', exchangeType: 'In Person' },
    { id: 55, skillId: 10, name: 'Mariam Ahmed', title: 'Communication Coach', rating: 4.9, reviews: 70, online: true, wants: 'Web Development', offers: ['Communication', 'Presentation'], description: 'Helps learners improve communication.', experience: '3+ years experience', swaps: 65, level: 'Expert', exchangeType: 'Online' },
    { id: 56, skillId: 10, name: 'Omar Samir', title: 'Public Speaking Trainer', rating: 4.8, reviews: 71, online: true, wants: 'Graphic Design', offers: ['Public Speaking', 'Presentation'], description: 'Can teach presentation skills.', experience: '3+ years experience', swaps: 66, level: 'Advanced', exchangeType: 'In Person' },
    { id: 57, skillId: 10, name: 'Farida Hassan', title: 'Presentation Coach', rating: 4.7, reviews: 72, online: false, wants: 'Photography', offers: ['Presentation', 'Storytelling'], description: 'Specialized in effective presentations.', experience: '3+ years experience', swaps: 67, level: 'Advanced', exchangeType: 'Online' }
  ];

  member = this.allMembers.find(m => m.id === this.id);

}