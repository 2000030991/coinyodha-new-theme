import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blog-list.component.html',
  styleUrl: './blog-list.component.css'
})
export class BlogListComponent {
  blogPosts = [
    {
      id: 1,
      image: 'assets/images/blog/pic1.jpg',
      authorImg: 'assets/images/avatar/avatar1.jpg',
      author: 'By Noare',
      date: '12 May 2022',
      title: 'Five Things To Avoid In Cryptocurrency',
      description: 'Nostrud tem exrcitation duis laboris nisi ut aliquip sed duis aute cupidata lorem ipsum dolor sit amet.'
    },
    {
      id: 2,
      image: 'assets/images/blog/pic2.jpg',
      authorImg: 'assets/images/avatar/avatar2.jpg',
      author: 'By Noare',
      date: '12 May 2022',
      title: 'Things That Make You Love Cryptocurrency',
      description: 'Nostrud tem exrcitation duis laboris nisi ut aliquip sed duis aute cupidata lorem ipsum dolor sit amet.'
    },
    {
      id: 3,
      image: 'assets/images/blog/pic3.jpg',
      authorImg: 'assets/images/avatar/avatar3.jpg',
      author: 'By Noare',
      date: '12 May 2022',
      title: 'Why You Should Not Go To Crypto Currency',
      description: 'Nostrud tem exrcitation duis laboris nisi ut aliquip sed duis aute cupidata lorem ipsum dolor sit amet.'
    },
    {
      id: 4,
      image: 'assets/images/blog/pic4.jpg',
      authorImg: 'assets/images/avatar/avatar1.jpg',
      author: 'By Noare',
      date: '12 May 2022',
      title: '14 Days To A Better Crypto Currency',
      description: 'Nostrud tem exrcitation duis laboris nisi ut aliquip sed duis aute cupidata lorem ipsum dolor sit amet.'
    }
  ];

  categories = ['Business (10)', 'Case Study (13)', 'Insights (9)', 'World (3)', 'Tax Solutions (12)', 'Creative (6)'];

  recentPosts = [
    {
      id: 5,
      image: 'assets/images/blog/small/pic1.jpg',
      title: 'Things That Make You Love Cryptocurrency',
      date: '17 May 2022'
    },
    {
      id: 6,
      image: 'assets/images/blog/small/pic2.jpg',
      title: '7 Ingenious Ways You Can Do With Cryptocurrency',
      date: '07 Jan, 2022'
    },
    {
      id: 7,
      image: 'assets/images/blog/small/pic3.jpg',
      title: '14 Days To A Better Crypto Currency',
      date: '25 Aug, 2022'
    }
  ];

  tags = ['Business', 'Corporate', 'Blog', 'Marketing', 'Creative', 'Web', 'Workers', 'Modern'];
}



