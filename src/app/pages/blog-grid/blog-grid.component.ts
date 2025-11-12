import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog-grid',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog-grid.component.html',
  styleUrls: ['./blog-grid.component.css']
})
export class BlogGridComponent {

  blogs = [
    {
      img: 'assets/images/blog/pic1.jpg',
      authorImg: 'assets/images/avatar/avatar1.jpg',
      author: 'By Noare',
      date: '12 May 2022',
      title: 'Things That Make You Love Cryptocurrency',
      desc: 'A wonderful serenity has taken of my entire soul, like these.'
    },
    {
      img: 'assets/images/blog/pic2.jpg',
      authorImg: 'assets/images/avatar/avatar2.jpg',
      author: 'By Frenchi',
      date: '18 May 2022',
      title: '7 Ingenious Ways You Can Do With Crypto',
      desc: 'A wonderful serenity has taken of my entire soul, like these.'
    },
    {
      img: 'assets/images/blog/pic3.jpg',
      authorImg: 'assets/images/avatar/avatar3.jpg',
      author: 'By Bucher',
      date: '22 May 2022',
      title: '14 Days To A Better Crypto Currency',
      desc: 'A wonderful serenity has taken of my entire soul, like these.'
    },
    {
      img: 'assets/images/blog/pic4.jpg',
      authorImg: 'assets/images/avatar/avatar2.jpg',
      author: 'By Jemmy',
      date: '24 May 2022',
      title: 'Why You Should Not Go To Cryptocurrency.',
      desc: 'A wonderful serenity has taken of my entire soul, like these.'
    },
    {
      img: 'assets/images/blog/pic5.jpg',
      authorImg: 'assets/images/avatar/avatar3.jpg',
      author: 'By Uvee',
      date: '25 May 2022',
      title: 'Five Easy Rules Of bitcoin.',
      desc: 'A wonderful serenity has taken of my entire soul, like these.'
    },
    {
      img: 'assets/images/blog/pic6.jpg',
      authorImg: 'assets/images/avatar/avatar1.jpg',
      author: 'By Atrin',
      date: '17 May 2022',
      title: '14 Days To A Better Crypto Currency.',
      desc: 'A wonderful serenity has taken of my entire soul, like these.'
    }
  ];

}




