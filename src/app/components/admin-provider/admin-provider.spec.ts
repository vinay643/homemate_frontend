import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminProvider } from './admin-provider';

describe('AdminProvider', () => {
  let component: AdminProvider;
  let fixture: ComponentFixture<AdminProvider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProvider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminProvider);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
