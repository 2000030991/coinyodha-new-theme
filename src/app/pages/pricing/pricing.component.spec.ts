import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PricingComponent } from './pricing.component';
import { RouterTestingModule } from '@angular/router/testing';
import { By } from '@angular/platform-browser';

describe('PricingComponent', () => {
  let component: PricingComponent;
  let fixture: ComponentFixture<PricingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [PricingComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(PricingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the PricingComponent', () => {
    expect(component).toBeTruthy();
  });

  it('should render pricing plans', () => {
    const planCards = fixture.debugElement.queryAll(By.css('.pricingtable-wrapper'));
    expect(planCards.length).toBe(component.pricingPlans.length);
  });

  it('should display correct plan titles', () => {
    const titles = fixture.debugElement.queryAll(By.css('.pricingtable-title'));
    titles.forEach((el, index) => {
      expect(el.nativeElement.textContent).toContain(component.pricingPlans[index].title);
    });
  });
});



