import { DOCUMENT } from '@angular/common';
import { Component, HostListener, OnDestroy, inject } from '@angular/core';
import { Language, PageKey, SiteTranslation, translations } from './translations';

@Component({
  selector: 'app-root',
  standalone: true,
  host: { '[class.lang-mr]': "language === 'mr'" },
  template: `
    <a class="skip" href="#main-content">{{ copy.skip }}</a>

    <header class="site-header">
      <a class="brand" href="#home" (click)="goHome($event, menuDialog)" [attr.aria-label]="copy.homeAria">
        <img class="brand__logo" src="assets/WaterPArk%20LOgo.png" [alt]="copy.logoAlt">
      </a>

      <div class="header-actions">
        <a class="hours" href="#visit"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>{{ copy.hours }}</span></a>
        <div class="language-switch" role="group" [attr.aria-label]="copy.languageLabel">
          <button type="button" [class.selected]="language === 'en'" [attr.aria-pressed]="language === 'en'" (click)="setLanguage('en')">EN</button>
          <button type="button" [class.selected]="language === 'mr'" [attr.aria-pressed]="language === 'mr'" (click)="setLanguage('mr')">मराठी</button>
        </div>
        <button class="menu-pill" type="button" (click)="openMenu(menuDialog)" aria-haspopup="dialog" [attr.aria-expanded]="menuOpen" aria-controls="park-menu"><span>{{ copy.menu }}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      </div>
    </header>

    <dialog #menuDialog id="park-menu" class="menu-dialog" (close)="menuOpen = false" (click)="closeOnBackdrop($event, menuDialog)" aria-labelledby="menu-title">
      <section class="menu-panel">
        <div class="menu-bar"><h2 id="menu-title">{{ copy.menu }}</h2><button class="menu-close" type="button" (click)="closeMenu(menuDialog)" [attr.aria-label]="copy.closeMenu">×</button></div>
        <nav class="menu-links" [attr.aria-label]="copy.parkPages">
          @for (item of menuItems; track item.key) {
            <a [href]="'#' + item.key" [class.active]="activePage === item.key" (click)="openPage(item.key, $event, menuDialog)">
              <span>{{ item.label }}</span><span class="menu-arrow" aria-hidden="true">⟶</span>
            </a>
          }
        </nav>
      </section>
    </dialog>

    <main id="main-content">
      @if (activePage === 'home') {
        <section class="hero" [attr.aria-roledescription]="copy.carouselRole" [attr.aria-label]="copy.heroLabel" (mouseenter)="pauseCarousel()" (mouseleave)="resumeCarousel()" (focusin)="pauseCarousel()" (focusout)="resumeCarousel()">
          @for (slide of slides; track slide.id; let i = $index) {
            <img class="hero__photo" [class.hero__photo--active]="i === activeSlide" [src]="slide.image" [alt]="slide.alt" [attr.aria-hidden]="i === activeSlide ? null : 'true'" [attr.fetchpriority]="i === activeSlide ? 'high' : 'auto'">
          }
          <div class="hero__shade"></div>
          <div class="hero__content">
            <p class="hero__eyebrow"><span class="wave-mark" aria-hidden="true">≋</span> {{ copy.heroLabel }}</p>
            <h1 id="hero-title">{{ slides[activeSlide].title }}<br><em>{{ slides[activeSlide].highlight }}</em></h1>
            <p class="hero__intro">{{ slides[activeSlide].description }}</p>
            <button class="explore-button" type="button" (click)="openPage('tickets', $event, menuDialog)">{{ copy.explorePark }} <span aria-hidden="true">⟶</span></button>
          </div>
          <div class="hero__controls" [attr.aria-label]="copy.carouselControls">
            <button type="button" class="hero__arrow" (click)="previousSlide()" [attr.aria-label]="copy.previousSlide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg></button>
            <button type="button" class="hero__arrow" (click)="nextSlide()" [attr.aria-label]="copy.nextSlide"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7"/></svg></button>
            <div class="hero__dots" [attr.aria-label]="copy.carouselControls">
              @for (slide of slides; track slide.id; let i = $index) {
                <button type="button" [class.is-active]="i === activeSlide" [attr.aria-label]="copy.showSlide + ' ' + (i + 1)" [attr.aria-current]="i === activeSlide ? 'true' : null" (click)="showSlide(i)"></button>
              }
            </div>
            <a class="hero__hint" href="#welcome">{{ copy.scrollToExplore }} <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section class="welcome wrap" id="welcome">
          <p class="eyebrow">{{ copy.welcomeEyebrow }}</p><h2>{{ copy.welcomeTitle }} <span>{{ copy.welcomeHighlight }}</span></h2>
          <p class="welcome__intro">{{ copy.welcomeIntro }}</p>
          <div class="feature-grid">
            @for (feature of copy.features; track feature.title; let i = $index) {
              <a class="feature-card" [href]="featureLinks[i]" (click)="openPage(featurePages[i], $event, menuDialog)"><span class="feature-icon" aria-hidden="true">{{ featureIcons[i] }}</span><h3>{{ feature.title }}</h3><p>{{ feature.description }}</p><span class="feature-arrow" aria-hidden="true">↗</span></a>
            }
          </div>
        </section>

        <section class="park-note" aria-labelledby="park-note-title">
          <div class="park-note__copy">
            <p class="eyebrow">{{ copy.natureEyebrow }}</p>
            <h2 id="park-note-title">{{ copy.natureTitle }}</h2>
            <p>{{ copy.natureDescription }}</p>
          </div>
          <a class="park-address" href="#directions" (click)="openPage('directions', $event, menuDialog)">
            <span class="park-address__pin" aria-hidden="true">⌖</span>
            <span class="park-address__text"><small>{{ copy.addressLabel }}</small><strong>{{ copy.address }}</strong></span>
            <span class="park-address__arrow" aria-hidden="true">↗</span>
          </a>
        </section>

        <section class="home-cta" id="visit"><div><p class="eyebrow">{{ copy.ctaEyebrow }}</p><h2>{{ copy.ctaTitle }}</h2></div><button class="explore-button" type="button" (click)="openPage('tickets', $event, menuDialog)">{{ copy.ticketsButton }} <span aria-hidden="true">⟶</span></button></section>
      } @else {
        <section class="page-banner" aria-labelledby="page-title">
          <img [src]="slideImages[0].image" [alt]="copy.pageBannerAlt" fetchpriority="high">
          <div class="page-banner__shade"></div>
          <div class="page-banner__content"><p class="hero__eyebrow"><span class="wave-mark" aria-hidden="true">≋</span> {{ copy.heroLabel }}</p><h1 id="page-title">{{ pages[activePage].title }}</h1><p>{{ pages[activePage].intro }}</p></div>
        </section>
        <section class="page-content wrap">
          <p class="eyebrow">{{ pages[activePage].eyebrow }}</p>
          <div class="page-intro"><h2>{{ pages[activePage].title }}<span>.</span></h2><p>{{ pages[activePage].intro }}</p></div>
          @if (activePage === 'faq') {
            <div class="faq-list">
              @for (card of pages[activePage].cards; track card.title) {
                <details><summary>{{ card.title }}</summary><p>{{ card.description }}</p></details>
              }
            </div>
          } @else {
            @if (activePage === 'directions') {
              <div class="map-location">
                <div class="map-location__map">
                  <iframe
                    title="Bavadekar Water Park location map"
                    src="https://www.google.com/maps?q=Miraj%20Bedag%20Road%2C%20Laxmi%20Nagar%2C%20Bedag&output=embed"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                    allowfullscreen>
                  </iframe>
                  <a class="map-location__place" [href]="googleMapsLink" target="_blank" rel="noopener noreferrer">
                    <span class="map-location__place-icon" aria-hidden="true">●</span>
                    <span><strong>Bavadekar Water Park</strong><small>{{ copy.address }}</small></span>
                  </a>
                  <a class="map-location__open" [href]="googleMapsLink" target="_blank" rel="noopener noreferrer">
                    <span aria-hidden="true">↗</span>
                    {{ language === 'mr' ? 'नकाशा उघडा' : 'Open in Maps' }}
                  </a>
                </div>
                <div class="map-location__details">
                  @for (card of pages[activePage].cards; track card.title; let i = $index) {
                    <article class="info-card"><span class="info-card__number">0{{ i + 1 }}</span><h3>{{ card.title }}</h3><p>{{ card.description }}</p>@if (card.detail) { <small>{{ card.detail }}</small> }</article>
                  }
                </div>
              </div>
            } @else if (activePage === 'rides') {
              <div class="ride-grid">
                @for (ride of pages[activePage].cards; track ride.title; let i = $index) {
                  <article class="ride-card">
                    <div class="ride-card__image">
                      <img [src]="ride.image" [alt]="ride.imageAlt || ride.title" loading="lazy">
                      <span class="ride-card__number">0{{ i + 1 }}</span>
                    </div>
                    <div class="ride-card__copy">
                      <h3>{{ ride.title }}</h3>
                      <p>{{ ride.description }}</p>
                      @if (ride.detail) { <small>{{ ride.detail }}</small> }
                    </div>
                  </article>
                }
              </div>
            } @else if (activePage === 'tickets') {
              <div class="package-grid">
                @for (package of pages[activePage].cards; track package.title; let i = $index) {
                  <article class="package-card">
                    <div class="package-card__header"><span>{{ package.badge }}</span></div>
                    <div class="package-card__body">
                      <h3>{{ package.title }}</h3>
                      <div class="package-card__meta">
                        @if (package.duration) { <p><span aria-hidden="true">◷</span>{{ package.duration }}</p> }
                        @if (package.categoryCount) { <p><span aria-hidden="true">♙</span>{{ package.categoryCount }}</p> }
                      </div>
                      @if (package.detail) { <p class="package-card__age">{{ package.detail }}</p> }
                      @if (package.included?.length) {
                        <div class="package-card__section"><h4>{{ language === 'mr' ? 'पॅकेजमध्ये काय आहे?' : "What's Included" }}</h4><ul>@for (item of package.included; track item) { <li>{{ item }}</li> }</ul></div>
                      }
                      @if (package.prices?.length) {
                        <div class="package-card__section"><h4>{{ language === 'mr' ? 'किंमत वर्ग' : 'Price Categories' }}</h4><div class="package-card__prices">@for (price of package.prices; track price.label) { <div><strong>{{ price.label }}<br><b>{{ price.amount }}</b></strong>@if (price.note) { <small>{{ price.note }}</small> }</div> }</div></div>
                      }
                      @if (package.timings?.length) {
                        <div class="package-card__section"><h4>{{ language === 'mr' ? 'उपलब्ध वेळा' : 'Available Timings' }}</h4><div class="package-card__timings">@for (timing of package.timings; track timing) { <span>{{ timing }}</span> }</div></div>
                      }
                      @if (package.features?.length) {
                        <div class="package-card__section"><h4>{{ language === 'mr' ? 'मुख्य वैशिष्ट्ये' : 'Key Features' }}</h4><div class="package-card__features">@for (feature of package.features; track feature) { <span>{{ feature }}</span> }</div></div>
                      }
                      <a class="package-card__book" [href]="'mailto:hello@bavadekar.example?subject=' + package.title" type="button">{{ language === 'mr' ? 'बुक करा' : 'Book Now' }} <span aria-hidden="true">↗</span></a>
                    </div>
                  </article>
                }
              </div>
            } @else {
              <div class="content-grid">
                @for (card of pages[activePage].cards; track card.title; let i = $index) {
                  <article class="info-card"><span class="info-card__number">0{{ i + 1 }}</span><h3>{{ card.title }}</h3><p>{{ card.description }}</p>@if (card.detail) { <small>{{ card.detail }}</small> }</article>
                }
              </div>
            }
          }
          <button class="back-home" type="button" (click)="goHome($event, menuDialog)">{{ copy.backHome }}</button>
        </section>
      }
    </main>

    <footer class="site-footer">
      <a class="brand brand--footer" href="#home" (click)="goHome($event, menuDialog)" [attr.aria-label]="copy.homeAria"><img class="brand__logo" src="assets/WaterPArk%20LOgo.png" [alt]="copy.logoAlt"></a>
      <p>{{ copy.footerTagline }}</p><span>{{ copy.footerCopyright }}</span>
    </footer>
  `,
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  menuOpen = false;
  language: Language = 'en';
  activePage: 'home' | PageKey = 'home';
  activeSlide = 0;
  autoplayPaused = false;
  private autoplayTimer?: ReturnType<typeof setInterval>;

  readonly googleMapsLink = 'https://maps.app.goo.gl/eUtdWRs5X8rzRKmt6';
  readonly featureLinks = ['#rides', '#tickets', '#visit'];
  readonly featurePages: PageKey[] = ['rides', 'tickets', 'timings'];
  readonly featureIcons = ['〰', '✳', '☀'];
  private readonly pageOrder: PageKey[] = ['about', 'rides', 'tickets', 'timings', 'food', 'facilities', 'water', 'directions', 'faq'];

  readonly slideImages = [
    {
      id: 'lazy-river',
      image: 'https://images.pexels.com/photos/31166929/pexels-photo-31166929.jpeg?auto=compress&cs=tinysrgb&w=2200',
    },
    {
      id: 'blue-water',
      image: 'https://images.pexels.com/photos/39897030/pexels-photo-39897030.jpeg?auto=compress&cs=tinysrgb&w=2200',
    },
    {
      id: 'ocean-waves',
      image: 'https://images.pexels.com/photos/1291448/pexels-photo-1291448.jpeg?auto=compress&cs=tinysrgb&w=2200',
    },
  ];

  get copy(): SiteTranslation {
    return translations[this.language];
  }

  get slides() {
    return this.slideImages.map((image, index) => ({ ...image, ...this.copy.slides[index] }));
  }

  get menuItems(): { key: PageKey; label: string }[] {
    return this.pageOrder.map((key) => ({ key, label: this.copy.menuItems[key] }));
  }

  get pages() {
    return this.copy.pages;
  }

  constructor() {
    const view = this.document.defaultView;
    this.language = view?.localStorage.getItem('bavadekar-language') === 'mr' ? 'mr' : 'en';
    this.updateDocumentLanguage();
    this.autoplayPaused = view?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;
    this.syncPageFromUrl();
    this.autoplayTimer = setInterval(() => {
      if (!this.autoplayPaused) {
        this.nextSlide();
      }
    }, 6500);
  }

  setLanguage(language: Language): void {
    if (this.language === language) return;
    this.language = language;
    this.updateDocumentLanguage();
    this.document.defaultView?.localStorage.setItem('bavadekar-language', language);
  }

  private updateDocumentLanguage(): void {
    this.document.documentElement.lang = this.language;
    this.document.title = this.copy.pageTitle;
    this.document.querySelector('meta[name="description"]')?.setAttribute('content', this.copy.metaDescription);
  }

  ngOnDestroy(): void {
    if (this.autoplayTimer) clearInterval(this.autoplayTimer);
  }

  @HostListener('window:popstate')
  onHistoryChange(): void {
    this.syncPageFromUrl();
  }

  private syncPageFromUrl(): void {
    const pageKey = window.location.hash.slice(1);
    this.activePage = pageKey === 'home' ? 'home' : this.menuItems.find((item) => item.key === pageKey)?.key ?? 'home';
  }

  nextSlide(): void {
    this.activeSlide = (this.activeSlide + 1) % this.slides.length;
  }

  previousSlide(): void {
    this.activeSlide = (this.activeSlide - 1 + this.slides.length) % this.slides.length;
  }

  showSlide(index: number): void {
    this.activeSlide = index;
  }

  pauseCarousel(): void {
    this.autoplayPaused = true;
  }

  resumeCarousel(): void {
    this.autoplayPaused = false;
  }

  openMenu(dialog: HTMLDialogElement): void {
    this.menuOpen = true;
    dialog.showModal();
  }

  closeMenu(dialog: HTMLDialogElement): void {
    dialog.close();
    this.menuOpen = false;
  }

  closeOnBackdrop(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.target === dialog) this.closeMenu(dialog);
  }

  openPage(page: PageKey, event: Event, dialog: HTMLDialogElement): void {
    event.preventDefault();
    this.activePage = page;
    window.history.pushState({ page }, '', `#${page}`);
    this.closeMenu(dialog);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  goHome(event: Event, dialog: HTMLDialogElement): void {
    event.preventDefault();
    this.activePage = 'home';
    window.history.pushState({ page: 'home' }, '', '#home');
    this.closeMenu(dialog);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
