import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageProvider } from './manage-provider';

describe('ManageProvider', () => {
  let component: ManageProvider;
  let fixture: ComponentFixture<ManageProvider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageProvider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageProvider);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
