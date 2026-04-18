import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  delivery: string;
  stock: string;
  description: string;
  longDescription: string;
  features: string[];
  tag: string;
  highlight: string;
  imageUrl: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      category: 'Laptops',
      price: 60000,
      originalPrice: 71999,
      rating: 4.5,
      reviews: 2381,
      delivery: 'Free delivery by tomorrow',
      stock: 'In stock',
      description: 'High performance laptop for work, study, and creative projects.',
      longDescription: 'Designed for power users who need fast startup, smooth multitasking, and a bright anti-glare display. Ideal for office work, coding, and everyday editing tasks.',
      features: [
        '15.6 inch Full HD anti-glare display',
        '16 GB RAM and 512 GB NVMe SSD',
        'Backlit keyboard with numeric pad',
        'Battery life up to 9 hours for mixed usage'
      ],
      tag: 'Top pick',
      highlight: 'Fast multitasking and a bright display.',
      imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 2,
      name: 'Mobile Phone',
      category: 'Mobiles',
      price: 20000,
      originalPrice: 23999,
      rating: 4.4,
      reviews: 3120,
      delivery: 'Free delivery in 1-2 days',
      stock: 'In stock',
      description: 'Latest Android smartphone with a clean design and all-day battery life.',
      longDescription: 'A stylish everyday phone with a vibrant AMOLED display, reliable camera setup, and optimized performance for social apps, calls, and streaming.',
      features: [
        '6.5 inch AMOLED display with 120 Hz refresh rate',
        '50 MP main camera with night mode',
        '5000 mAh battery with fast charging',
        'Dual SIM with 5G connectivity'
      ],
      tag: 'Popular',
      highlight: 'Perfect for everyday photos and apps.',
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 3,
      name: 'Headphones',
      category: 'Audio',
      price: 3000,
      originalPrice: 4299,
      rating: 4.2,
      reviews: 1790,
      delivery: 'Free delivery by tomorrow',
      stock: 'In stock',
      description: 'Noise cancelling headphones for focused listening and travel.',
      longDescription: 'These over-ear headphones combine soft cushions, clean bass, and active noise reduction, making them perfect for long commutes and deep work sessions.',
      features: [
        'Hybrid noise cancellation for busy environments',
        'Up to 35 hours battery backup',
        'Quick charge: 10 min for 5 hours playback',
        'Bluetooth 5.3 with dual device pairing'
      ],
      tag: 'Audio',
      highlight: 'Comfortable sound for long sessions.',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 4,
      name: 'Smart Watch',
      category: 'Wearables',
      price: 5000,
      originalPrice: 6999,
      rating: 4.1,
      reviews: 1142,
      delivery: 'Free delivery in 2 days',
      stock: 'In stock',
      description: 'Fitness tracking smartwatch to keep your day on track.',
      longDescription: 'Track steps, heart rate, workouts, and sleep with a bright always-on display and lightweight design that is comfortable for all-day wear.',
      features: [
        '1.85 inch touch display with 600 nits brightness',
        'Heart rate and SpO2 tracking',
        'Multiple sport modes with activity summary',
        'IP68 rated water resistance'
      ],
      tag: 'New',
      highlight: 'Health tracking with quick notifications.',
      imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 5,
      name: 'Bluetooth Speaker',
      category: 'Audio',
      price: 2500,
      originalPrice: 3499,
      rating: 4.3,
      reviews: 987,
      delivery: 'Free delivery by tomorrow',
      stock: 'Limited stock',
      description: 'Portable Bluetooth speaker with deep bass and splash-resistant body.',
      longDescription: 'Compact speaker built for living rooms, balconies, and weekend trips. Enjoy clear vocals, punchy bass, and stable connectivity with long battery life.',
      features: [
        '20 W stereo output with bass boost',
        'Up to 12 hours playback on a full charge',
        'IPX6 splash-resistant build',
        'USB-C charging with low-latency mode'
      ],
      tag: 'Trending',
      highlight: 'Party-ready sound in a compact design.',
      imageUrl: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 6,
      name: 'Wireless Mouse',
      category: 'Accessories',
      price: 1200,
      originalPrice: 1699,
      rating: 4.4,
      reviews: 2235,
      delivery: 'Free delivery by tomorrow',
      stock: 'In stock',
      description: 'Ergonomic wireless mouse with silent clicks and smooth scrolling.',
      longDescription: 'A productivity-focused wireless mouse designed for comfort during long office hours. Smooth tracking, silent buttons, and dependable battery performance.',
      features: [
        'Adjustable DPI up to 2400',
        'Silent click switches for quiet workspaces',
        '2.4 GHz receiver and Bluetooth mode',
        'Battery life up to 10 months'
      ],
      tag: 'Best seller',
      highlight: 'Comfortable grip for everyday productivity.',
      imageUrl: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 7,
      name: 'Mechanical Keyboard',
      category: 'Accessories',
      price: 4500,
      originalPrice: 5799,
      rating: 4.6,
      reviews: 1460,
      delivery: 'Free delivery in 2 days',
      stock: 'In stock',
      description: 'Mechanical keyboard with RGB backlight and tactile typing feel.',
      longDescription: 'Engineered for coders, gamers, and heavy typists, this keyboard offers excellent key travel, reliable switches, and customizable RGB effects.',
      features: [
        'Hot-swappable tactile switches',
        'Per-key RGB with custom profiles',
        'Detachable USB-C cable',
        'Anti-ghosting and N-key rollover'
      ],
      tag: 'Pro',
      highlight: 'Crisp typing feel with premium build quality.',
      imageUrl: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1200&q=80'
    },
    {
      id: 8,
      name: 'Tablet',
      category: 'Tablets',
      price: 28000,
      originalPrice: 32999,
      rating: 4.3,
      reviews: 842,
      delivery: 'Free delivery in 1-2 days',
      stock: 'In stock',
      description: 'Slim entertainment and productivity tablet with vivid display.',
      longDescription: 'Enjoy movies, notes, online classes, and light creative work on a large display with powerful speakers and fast charging support.',
      features: [
        '11 inch display with quad speakers',
        'Stylus support for writing and sketching',
        '8 GB RAM and 128 GB internal storage',
        'Fast charge battery with USB-C'
      ],
      tag: 'Value',
      highlight: 'Great for study, entertainment, and travel.',
      imageUrl: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  featuredIndex = 0;
  private featuredSlideTimer: ReturnType<typeof setInterval> | null = null;
  activePreviewProduct: Product | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.startFeaturedAutoplay();
  }

  ngOnDestroy(): void {
    if (this.featuredSlideTimer) {
      clearInterval(this.featuredSlideTimer);
    }
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get featuredProduct(): Product {
    return this.products[this.featuredIndex];
  }

  previewProduct(product: Product): void {
    this.activePreviewProduct = product;
  }

  closePreview(): void {
    this.activePreviewProduct = null;
  }

  previousFeatured(): void {
    this.featuredIndex = (this.featuredIndex - 1 + this.products.length) % this.products.length;
    this.restartFeaturedAutoplay();
  }

  nextFeatured(): void {
    this.featuredIndex = (this.featuredIndex + 1) % this.products.length;
    this.restartFeaturedAutoplay();
  }

  setFeatured(index: number): void {
    this.featuredIndex = index;
    this.restartFeaturedAutoplay();
  }

  getDiscount(product: Product): number {
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }

  orderNow(product: Product): void {
    this.closePreview();

    if (this.isLoggedIn()) {
      this.router.navigate(['/orders']);
      return;
    }

    this.router.navigate(['/login'], {
      queryParams: {
        returnUrl: '/orders'
      }
    });
  }

  private startFeaturedAutoplay(): void {
    this.featuredSlideTimer = setInterval(() => {
      this.featuredIndex = (this.featuredIndex + 1) % this.products.length;
    }, 3500);
  }

  private restartFeaturedAutoplay(): void {
    if (this.featuredSlideTimer) {
      clearInterval(this.featuredSlideTimer);
    }

    this.startFeaturedAutoplay();
  }

}