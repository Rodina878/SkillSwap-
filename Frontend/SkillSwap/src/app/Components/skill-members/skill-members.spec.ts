import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkillMembers } from './skill-members';

describe('SkillMembers', () => {
  let component: SkillMembers;
  let fixture: ComponentFixture<SkillMembers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SkillMembers],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillMembers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
