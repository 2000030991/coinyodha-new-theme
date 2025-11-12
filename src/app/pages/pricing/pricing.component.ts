import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.css']
})
export class PricingComponent {

  pricingPlans = [
    {
      title: 'Lite',
      subtitle: 'Perfect to get started',
      price: 11,
      description: 'Life-includes:',
      features: [
        'Review Your Question',
        'Analysis of Your "I Have"',
        'Work with Resources',
        'Support & Mentoring'
      ],
      icon: 'assets/images/icons/lite.svg'
    },
    {
      title: 'Pro',
      subtitle: 'For professionals and growing traders',
      price: 21,
      description: 'Everything in Lite, Plus:',
      features: [
        'All Lite Features',
        'Advanced Analytics',
        'Dedicated Support',
        'Premium Learning Resources'
      ],
      popular: true,
      icon: 'assets/images/icons/pro.svg'
    },
    {
      title: 'Enterprise',
      subtitle: 'For businesses and large teams',
      price: 49,
      description: 'Everything in Pro, Plus:',
      features: [
        'Team Management Tools',
        '24/7 Support',
        'Custom API Integration',
        'Unlimited Access'
      ],
      active: true,
      icon: 'assets/images/icons/enterprise.svg'
    }
  ];

}






