import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndSite } from './end-site';

describe('EndSite', () => {
  let component: EndSite;
  let fixture: ComponentFixture<EndSite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EndSite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EndSite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
