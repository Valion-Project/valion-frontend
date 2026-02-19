import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeOperator } from './home-operator';

describe('HomeOperator', () => {
  let component: HomeOperator;
  let fixture: ComponentFixture<HomeOperator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeOperator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeOperator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
