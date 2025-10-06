import { ComponentFixture, TestBed } from '@angular/core/testing';

import { I18nExample } from './i18n-example';

describe('I18nExample', () => {
  let component: I18nExample;
  let fixture: ComponentFixture<I18nExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [I18nExample]
    })
      .compileComponents();

    fixture = TestBed.createComponent(I18nExample);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
