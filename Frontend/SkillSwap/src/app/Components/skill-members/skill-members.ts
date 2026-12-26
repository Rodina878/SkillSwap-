
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';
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

type MemberData = [
  number, number, string, string, number, string,
  string[], string, string, boolean
];

@Component({
  selector: 'app-skill-members',
  standalone: false,
  styleUrl: './skill-members.css',
  templateUrl: './skill-members.html',
})
export class SkillMembers {

  route = inject(ActivatedRoute);

  skillId = Number(this.route.snapshot.paramMap.get('id'));

  searchText = '';
  selectedLevel = 'All';
  selectedType = 'All';
  sortBy = 'rating';

  skillNames: { [key: number]: string } = {
    1: 'Graphic Design',
    2: 'Programming',
    3: 'UI/UX Design',
    4: 'Frontend Development',
    5: 'Photography',
    6: 'English Language',
    7: 'Digital Marketing',
    8: 'Video Editing',
    9: 'Web Development',
    10: 'Communication Skills'
  };

  get skillName() {
    return this.skillNames[this.skillId] || 'Skill Members';
  }

  createMember(data: MemberData): Member {
    const [
      id, skillId, name, title, rating, wants,
      offers, description, level, online
    ] = data;

    return {
      id,
      skillId,
      name,
      title,
      rating,
      reviews: 15 + (id % 20),
      online,
      wants,
      offers,
      description,
      experience: '3+ years experience',
      swaps: 10 + (id % 30),
      level,
      exchangeType: id % 2 === 0 ? 'Online' : 'In Person'
    };
  }

  allMembers: Member[] = [

    this.createMember([10, 1, 'Sara Ahmed', 'Senior Graphic Designer', 4.9, 'Web Development', ['Graphic Design', 'Figma', 'Brand Identity'], 'Specialist in branding, logo design and Adobe Illustrator.', 'Expert', true]),
    this.createMember([11, 1, 'Omar Hassan', 'UI & Brand Designer', 4.8, 'Photography & Video', ['Graphic Design', 'Photoshop', 'Typography'], 'Passionate about typography, posters and Photoshop.', 'Advanced', true]),
    this.createMember([12, 1, 'Mona Ali', 'Visual Artist & Illustrator', 5.0, 'Python & Coding', ['Graphic Design', 'Illustration', 'Drawing'], 'Can teach vector art, branding and packaging.', 'Expert', true]),
    this.createMember([13, 1, 'Karim Youssef', 'Freelance Graphic Designer', 4.7, 'Spanish Language', ['Graphic Design', 'Adobe Illustrator'], 'Expert in Adobe Creative Suite and layout design.', 'Advanced', false]),
    this.createMember([14, 1, 'Nour Ibrahim', 'Digital Illustrator', 4.9, 'Digital Marketing', ['Graphic Design', 'Illustration', 'Canva'], 'Specialized in editorial design and infographic creation.', 'Advanced', true]),

    this.createMember([15, 2, 'Mona Mostafa', 'Python Developer', 5.0, 'UI/UX Design', ['Python', 'Programming', 'OOP'], 'Can teach Python fundamentals and problem solving.', 'Expert', true]),
    this.createMember([16, 2, 'Ahmed Samir', 'Backend Developer', 4.8, 'Graphic Design', ['JavaScript', 'Node.js', 'Programming'], 'Backend developer interested in APIs and databases.', 'Advanced', true]),
    this.createMember([17, 2, 'Hana Mahmoud', 'Software Developer', 4.9, 'English', ['C++', 'Python', 'Algorithms'], 'Enjoys explaining programming basics.', 'Advanced', false]),
    this.createMember([18, 2, 'Karim Adel', 'Java Developer', 4.7, 'Photography', ['Java', 'OOP', 'Programming'], 'Experienced in object-oriented programming.', 'Intermediate', true]),
    this.createMember([19, 2, 'Malak Tarek', 'C++ Developer', 4.8, 'Graphic Design', ['C++', 'Problem Solving'], 'Can help beginners understand coding logic.', 'Intermediate', true]),

    this.createMember([20, 3, 'Salwa Shady', 'UI/UX Designer', 4.9, 'Frontend Development', ['UI/UX Design', 'Figma', 'Wireframing'], 'Interested in user research and creating useful digital experiences.', 'Advanced', true]),
    this.createMember([21, 3, 'Malak Samir', 'Product Designer', 4.8, 'Python', ['UI/UX Design', 'Prototyping', 'Design Thinking'], 'Focuses on product design and user experience.', 'Expert', true]),
    this.createMember([22, 3, 'Karim Adel', 'UX Researcher', 4.7, 'Photography', ['UX Research', 'Personas', 'User Testing'], 'Can teach research methods and usability testing.', 'Advanced', false]),
    this.createMember([23, 3, 'Farida Hassan', 'Mobile App Designer', 4.9, 'English', ['UI Design', 'Figma', 'Mobile Design'], 'Creates modern mobile app interfaces.', 'Advanced', true]),
    this.createMember([24, 3, 'Jana Khaled', 'UX/UI Designer', 4.8, 'Marketing', ['UI/UX Design', 'Prototyping'], 'Interested in solving real user problems.', 'Intermediate', true]),

    this.createMember([25, 4, 'Ali Hassan', 'Frontend Developer', 4.8, 'Graphic Design', ['HTML', 'CSS', 'JavaScript'], 'Builds responsive websites and interfaces.', 'Expert', true]),
    this.createMember([26, 4, 'Farida Tarek', 'Angular Developer', 5.0, 'Photography', ['Angular', 'TypeScript', 'Bootstrap'], 'Can teach Angular fundamentals and components.', 'Advanced', true]),
    this.createMember([27, 4, 'Youssef Ali', 'React Developer', 4.9, 'UI/UX Design', ['React', 'JavaScript', 'CSS'], 'Enjoys building interactive web applications.', 'Advanced', false]),
    this.createMember([28, 4, 'Omar Nabil', 'JavaScript Developer', 4.7, 'English', ['JavaScript', 'HTML', 'CSS'], 'Can help beginners start frontend development.', 'Intermediate', true]),
    this.createMember([29, 4, 'Reem Ashraf', 'Frontend Engineer', 4.8, 'Video Editing', ['React', 'Bootstrap', 'Responsive Design'], 'Specialized in responsive web design.', 'Advanced', true]),

    this.createMember([30, 5, 'Laila Ashraf', 'Professional Photographer', 4.9, 'UI/UX Design', ['Photography', 'Portraits', 'Lighting'], 'Professional in portrait photography.', 'Expert', true]),
    this.createMember([31, 5, 'Adam Mostafa', 'Portrait Photographer', 4.8, 'English', ['Portrait Photography', 'Editing'], 'Enjoys teaching camera basics and composition.', 'Advanced', true]),
    this.createMember([32, 5, 'Jana Khaled', 'Product Photographer', 4.7, 'Programming', ['Product Photography', 'Lighting'], 'Creates professional product photos.', 'Advanced', false]),
    this.createMember([33, 5, 'Mariam Hassan', 'Fashion Photographer', 4.9, 'Marketing', ['Fashion Photography', 'Editing'], 'Interested in creative fashion photography.', 'Expert', true]),
    this.createMember([34, 5, 'Ziad Ahmed', 'Event Photographer', 4.8, 'Web Development', ['Event Photography', 'Camera Skills'], 'Can teach event photography and composition.', 'Intermediate', true]),

    this.createMember([35, 6, 'Aya Mohamed', 'English Teacher', 5.0, 'UI/UX Design', ['English', 'Grammar', 'Speaking'], 'Helps beginners improve their English.', 'Expert', true]),
    this.createMember([36, 6, 'Mahmoud Ali', 'English Conversation Coach', 4.8, 'Programming', ['English', 'Conversation', 'Pronunciation'], 'Focuses on daily English conversations.', 'Advanced', true]),
    this.createMember([37, 6, 'Salma Hassan', 'English Tutor', 4.9, 'Graphic Design', ['English', 'Writing', 'Grammar'], 'Enjoys teaching English in simple ways.', 'Advanced', false]),
    this.createMember([38, 6, 'Nour Samir', 'Conversation Trainer', 4.7, 'Photography', ['English', 'Speaking'], 'Helps learners build speaking confidence.', 'Intermediate', true]),
    this.createMember([39, 6, 'Omar Adel', 'IELTS Instructor', 4.8, 'Frontend Development', ['IELTS', 'English', 'Writing'], 'Can help with IELTS preparation.', 'Expert', true]),

    this.createMember([40, 7, 'Mostafa Nabil', 'Digital Marketer', 4.9, 'Graphic Design', ['Digital Marketing', 'SEO', 'Content'], 'Experienced in online marketing strategies.', 'Expert', true]),
    this.createMember([41, 7, 'Reem Wael', 'Social Media Manager', 4.7, 'Web Development', ['Social Media', 'Marketing'], 'Can teach social media management.', 'Advanced', true]),
    this.createMember([42, 7, 'Mariam Samir', 'SEO Specialist', 4.8, 'Photography', ['SEO', 'Digital Marketing'], 'Focuses on search engine optimization.', 'Advanced', false]),
    this.createMember([43, 7, 'Khaled Hassan', 'Content Strategist', 4.9, 'English', ['Content Marketing', 'Copywriting'], 'Creates content strategies for brands.', 'Expert', true]),
    this.createMember([44, 7, 'Menna Ali', 'Marketing Specialist', 4.8, 'UI/UX Design', ['Marketing', 'Social Media'], 'Interested in brand growth and marketing.', 'Intermediate', true]),

    this.createMember([45, 8, 'Ziad Hany', 'Video Editor', 4.8, 'Photography', ['Video Editing', 'Premiere Pro'], 'Can teach video editing basics.', 'Advanced', true]),
    this.createMember([46, 8, 'Menna Adel', 'Motion Graphics Designer', 4.9, 'Python', ['After Effects', 'Motion Graphics'], 'Creates animations and motion graphics.', 'Expert', true]),
    this.createMember([47, 8, 'Omar Khaled', 'Content Editor', 4.7, 'English', ['Video Editing', 'Content Creation'], 'Enjoys editing social media videos.', 'Intermediate', false]),
    this.createMember([48, 8, 'Sara Mahmoud', 'Video Producer', 4.9, 'Graphic Design', ['Video Production', 'Editing'], 'Experienced in video production.', 'Advanced', true]),
    this.createMember([49, 8, 'Ali Samir', 'YouTube Editor', 4.8, 'Web Development', ['YouTube Editing', 'Premiere Pro'], 'Can teach editing for YouTube content.', 'Advanced', true]),

    this.createMember([50, 9, 'Khaled Mostafa', 'Full Stack Developer', 4.9, 'Photography', ['HTML', 'CSS', 'Node.js'], 'Builds complete web applications.', 'Expert', true]),
    this.createMember([51, 9, 'Hana Adel', 'Web Developer', 4.8, 'English', ['Web Development', 'JavaScript'], 'Enjoys teaching web development basics.', 'Advanced', true]),
    this.createMember([52, 9, 'Nour Ali', 'Backend Engineer', 4.7, 'UI/UX Design', ['Node.js', 'Express', 'MongoDB'], 'Specialized in backend APIs.', 'Advanced', false]),
    this.createMember([53, 9, 'Ahmed Samir', 'Node.js Developer', 4.9, 'Graphic Design', ['Node.js', 'Express', 'APIs'], 'Can teach backend development.', 'Expert', true]),
    this.createMember([54, 9, 'Farida Omar', 'MEAN Stack Developer', 4.8, 'Marketing', ['Angular', 'Node.js', 'MongoDB'], 'Works with MEAN stack applications.', 'Advanced', true]),

    this.createMember([55, 10, 'Mariam Ahmed', 'Communication Coach', 4.9, 'Web Development', ['Communication', 'Presentation'], 'Helps learners improve communication.', 'Expert', true]),
    this.createMember([56, 10, 'Omar Samir', 'Public Speaking Trainer', 4.8, 'Graphic Design', ['Public Speaking', 'Presentation'], 'Can teach presentation skills.', 'Advanced', true]),
    this.createMember([57, 10, 'Farida Hassan', 'Presentation Coach', 4.7, 'Photography', ['Presentation', 'Storytelling'], 'Specialized in effective presentations.', 'Advanced', false]),
    this.createMember([58, 10, 'Youssef Mahmoud', 'Soft Skills Trainer', 4.9, 'Programming', ['Communication', 'Teamwork'], 'Helps people improve teamwork.', 'Expert', true]),
    this.createMember([59, 10, 'Jana Mostafa', 'Communication Specialist', 4.8, 'English', ['Communication', 'Listening'], 'Focuses on communication and listening.', 'Intermediate', true])
  ];

  members = this.allMembers.filter(m => m.skillId === this.skillId);

  get filteredMembers() {
    let result = this.members.filter(m => {

      const search = this.searchText.toLowerCase().trim();

      const matchesSearch =
        m.name.toLowerCase().includes(search) ||
        m.title.toLowerCase().includes(search) ||
        m.offers.some(s => s.toLowerCase().includes(search)) ||
        m.wants.toLowerCase().includes(search);

      const matchesLevel =
        this.selectedLevel === 'All' ||
        m.level === this.selectedLevel;

      const matchesType =
        this.selectedType === 'All' ||
        m.exchangeType === this.selectedType;

      return matchesSearch && matchesLevel && matchesType;
    });

    if (this.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }

  clearFilters() {
    this.searchText = '';
    this.selectedLevel = 'All';
    this.selectedType = 'All';
    this.sortBy = 'rating';
  }
}
