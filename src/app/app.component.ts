import { DOCUMENT } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Component, HostListener, OnDestroy, inject } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Language, ParkCard, PageKey, SiteTranslation, translations } from './translations';
import { environment } from './environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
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

    <dialog #packageDialog class="package-dialog" (close)="packageDialogOpen = false" (click)="closePackageOnBackdrop($event, packageDialog)" [attr.aria-labelledby]="'package-dialog-title'">
      @if (selectedPackage) {
        <article class="package-dialog__panel">
          <div class="package-dialog__top">
            @if (selectedPackage.image) { <img [src]="selectedPackage.image" [alt]="selectedPackage.imageAlt || selectedPackage.title"> }
            <div class="package-dialog__title"><span>{{ selectedPackage.badge }}</span><h2 id="package-dialog-title">{{ selectedPackage.title }}</h2></div>
            <button type="button" class="package-dialog__close" (click)="closePackageDetails(packageDialog)" [attr.aria-label]="language === 'mr' ? 'तपशील बंद करा' : 'Close package details'">×</button>
          </div>
          <div class="package-dialog__body">
            <div class="package-dialog__main">
              <section class="dialog-section"><h3>{{ language === 'mr' ? 'पॅकेज माहिती' : 'Package Information' }}</h3>
                <dl>
                  <div><dt>{{ language === 'mr' ? 'कालावधी' : 'Duration' }}</dt><dd>{{ selectedPackage.duration }}</dd></div>
                  @if (selectedPackage.categoryCount) { <div><dt>{{ language === 'mr' ? 'वर्ग' : 'Category' }}</dt><dd>{{ selectedPackage.categoryCount }}</dd></div> }
                  @if (selectedPackage.maxCapacity) { <div><dt>{{ language === 'mr' ? 'जास्तीत जास्त क्षमता' : 'Max Capacity' }}</dt><dd>{{ selectedPackage.maxCapacity }}</dd></div> }
                </dl>
              </section>
              @if (selectedPackage.descriptionLong) { <section class="dialog-section"><h3>{{ language === 'mr' ? 'वर्णन' : 'Description' }}</h3><p>{{ selectedPackage.descriptionLong }}</p></section> }
              @if (selectedPackage.included?.length) { <section class="dialog-section"><h3>{{ language === 'mr' ? 'पॅकेजमध्ये काय आहे?' : "What's Included" }}</h3><ul class="dialog-checklist">@for (item of selectedPackage.included; track item) { <li>{{ item }}</li> }</ul></section> }
              @if (selectedPackage.timings?.length) { <section class="dialog-section"><h3>{{ language === 'mr' ? 'उपलब्ध वेळा' : 'Available Timings' }}</h3><div class="dialog-pills">@for (timing of selectedPackage.timings; track timing) { <span>{{ timing }}</span> }</div></section> }
              @if (selectedPackage.features?.length) { <section class="dialog-section"><h3>{{ language === 'mr' ? 'मुख्य वैशिष्ट्ये' : 'Key Features' }}</h3><div class="dialog-pills">@for (feature of selectedPackage.features; track feature) { <span>{{ feature }}</span> }</div></section> }
              @if (selectedPackage.important?.length) { <section class="dialog-section dialog-important"><h3>{{ language === 'mr' ? 'महत्त्वाची माहिती' : 'Important Information' }}</h3><ul>@for (item of selectedPackage.important; track item) { <li>{{ item }}</li> }</ul></section> }
              @if (selectedPackage.about) { <section class="dialog-section"><h3>{{ language === 'mr' ? 'पार्काबद्दल' : 'About Bavadekar Water Park' }}</h3><p>{{ selectedPackage.about }}</p></section> }
              @if (selectedPackage.address || selectedPackage.contact) { <section class="dialog-section dialog-contact"><h3>{{ language === 'mr' ? 'स्थान आणि संपर्क' : 'Location & Contact' }}</h3>@if (selectedPackage.address) { <p><span aria-hidden="true">⌖</span>{{ selectedPackage.address }}</p>}@if (selectedPackage.contact) { <p><span aria-hidden="true">☎</span>{{ selectedPackage.contact }}</p>}</section> }
            </div>
            @if (selectedPackage.prices?.length) {
              <aside class="package-dialog__prices"><h3>{{ language === 'mr' ? 'किंमत वर्ग' : 'Price Categories' }}</h3>@for (price of selectedPackage.prices; track price.label) { <div><span>{{ price.label }}<small>{{ price.note }}</small></span><strong>{{ price.amount }}</strong></div> }</aside>
            }
          </div>
        </article>
      }
    </dialog>

    <main id="main-content">
      @if (activePage === 'booking') {
        <section class="booking-page" aria-labelledby="booking-title">
          <div class="booking-page__heading">
            <p class="eyebrow">{{ language === 'mr' ? 'तुमची भेट निश्चित करा' : 'RESERVE YOUR DAY' }}</p>
            <h1 id="booking-title">{{ language === 'mr' ? 'तिकीट बुक करा' : 'Book Your Ticket' }}</h1>
            @if (selectedBookingPackage) { <p>{{ language === 'mr' ? 'निवडलेले पॅकेज:' : 'Selected package:' }} <strong>{{ selectedBookingPackage }}</strong></p> }
          </div>
          <div class="booking-form-wrap">
            @if (bookingSuccess) {
              <div class="booking-success">
                <span aria-hidden="true">✓</span>
                <h2>{{ language === 'mr' ? 'बुकिंग मिळाली!' : 'Booking received!' }}</h2>
                <p>{{ language === 'mr' ? 'तुमची बुकिंग तपासली जाईल आणि WhatsApp/फोनवर माहिती दिली जाईल.' : 'Your booking has been recorded and will be confirmed by WhatsApp or phone.' }}</p>
                <div class="booking-confirmation-id"><span>{{ language === 'mr' ? 'बुकिंग आयडी' : 'Booking ID' }}</span><strong>{{ confirmedBookingId }}</strong></div>
                <button type="button" (click)="resetBooking()">{{ language === 'mr' ? 'नवीन बुकिंग' : 'Make another booking' }}</button>
              </div>
            } @else {
              <div class="booking-progress"><span [class.active]="bookingStep === 1">1</span><i [class.active]="bookingStep === 2"></i><span [class.active]="bookingStep === 2">2</span><strong>{{ bookingStep === 1 ? (language === 'mr' ? 'Fill Details' : 'Fill Details') : (language === 'mr' ? 'पेमेंट पद्धत' : 'Payment Mode') }}</strong></div>

              @if (bookingStep === 1) {
                <form class="booking-form" #detailsForm="ngForm" (ngSubmit)="goToPayment(detailsForm)">
                  <div class="booking-package-card">
                    <div><small>{{ language === 'mr' ? 'निवडलेले पॅकेज' : 'Selected package' }}</small><strong>{{ selectedBookingPackage }}</strong><span>{{ selectedBookingPackageCard?.description }}</span></div>
                    <b>{{ selectedPackagePriceLabel }}</b>
                  </div>

                  <div class="booking-grid">
                    <label class="booking-field" [class.invalid]="detailsSubmitted && !visitDate"><span>{{ language === 'mr' ? 'भेटीची तारीख *' : 'Visit Date *' }}</span><input type="date" name="visitDate" [(ngModel)]="visitDate" [min]="minimumVisitDate" required>@if (detailsSubmitted && !visitDate) { <small class="field-error">{{ language === 'mr' ? 'कृपया भेटीची तारीख निवडा.' : 'Please select a visit date.' }}</small> }</label>
                    @if (isGeneralPackage) {
                      <div class="booking-counts">
                        <label class="booking-field"><span>{{ language === 'mr' ? 'प्रौढ *' : 'Adults *' }}</span><div class="stepper"><button type="button" (click)="changeCount('adults', -1)" [disabled]="adults < 1">−</button><input type="number" name="adults" [(ngModel)]="adults" min="1" required><button type="button" (click)="changeCount('adults', 1)">+</button></div></label>
                        <label class="booking-field"><span>{{ language === 'mr' ? 'मुले' : 'Children' }}</span><div class="stepper"><button type="button" (click)="changeCount('children', -1)" [disabled]="children < 1">−</button><input type="number" name="children" [(ngModel)]="children" min="0"><button type="button" (click)="changeCount('children', 1)">+</button></div></label>
                      </div>
                    } @else if (isHalfDayPackage) {
                      <div class="booking-counts">
                        <label class="booking-field"><span>{{ language === 'mr' ? 'प्रौढ *' : 'Adults *' }}</span><div class="stepper"><button type="button" (click)="changeCount('adults', -1)" [disabled]="adults < 1">−</button><input type="number" name="adults" [(ngModel)]="adults" min="1" required><button type="button" (click)="changeCount('adults', 1)">+</button></div></label>
                        <label class="booking-field"><span>{{ language === 'mr' ? 'मुले' : 'Children' }}</span><div class="stepper"><button type="button" (click)="changeCount('children', -1)" [disabled]="children < 1">−</button><input type="number" name="children" [(ngModel)]="children" min="0"><button type="button" (click)="changeCount('children', 1)">+</button></div></label>
                      </div>
                    } @else if (isSchoolPackage) {
                      <div class="booking-school">
                        <label class="booking-field" [class.invalid]="detailsSubmitted && !schoolCategory"><span>{{ language === 'mr' ? 'किंमत वर्ग निवडा *' : 'Select Price Category *' }}</span><select name="schoolCategory" [(ngModel)]="schoolCategory" (ngModelChange)="updateSchoolCategory()" required><option value="" disabled>{{ language === 'mr' ? 'वर्ग निवडा' : 'Choose category' }}</option>@for (price of selectedBookingPackageCard?.prices || []; track price.label) { <option [value]="price.label">{{ price.label }} — ₹{{ price.amount.replace('₹', '') }}</option> }</select>@if (detailsSubmitted && !schoolCategory) { <small class="field-error">{{ language === 'mr' ? 'कृपया किंमत वर्ग निवडा.' : 'Please select a price category.' }}</small> }</label>
                        <label class="booking-field" [class.invalid]="detailsSubmitted && guests < 1"><span>{{ language === 'mr' ? 'एकूण विद्यार्थी / पाहुणे *' : 'Number of Students / Guests *' }}</span><div class="stepper"><button type="button" (click)="changeCount('guests', -1)" [disabled]="guests < 1">−</button><input type="number" name="guests" [(ngModel)]="guests" min="1" required><button type="button" (click)="changeCount('guests', 1)">+</button></div>@if (detailsSubmitted && guests < 1) { <small class="field-error">{{ language === 'mr' ? 'किमान १ पाहुणा आवश्यक.' : 'At least 1 guest is required.' }}</small> }</label>
                      </div>
                    } @else {
                      <label class="booking-field"><span>{{ language === 'mr' ? 'एकूण पाहुणे *' : 'Number of Guests *' }}</span><div class="stepper"><button type="button" (click)="changeCount('guests', -1)" [disabled]="guests < 1">−</button><input type="number" name="guests" [(ngModel)]="guests" min="1" required><button type="button" (click)="changeCount('guests', 1)">+</button></div></label>
                    }
                  </div>

                  <div class="booking-section"><h3>{{ language === 'mr' ? 'वैयक्तिक माहिती' : 'Personal Information' }}</h3>
                    <div class="booking-grid"><label class="booking-field" [class.invalid]="detailsSubmitted && !fullName.trim()"><span>{{ language === 'mr' ? 'पूर्ण नाव *' : 'Full Name *' }}</span><input type="text" name="fullName" [(ngModel)]="fullName" [placeholder]="language === 'mr' ? 'तुमचे पूर्ण नाव' : 'Enter your full name'" required>@if (detailsSubmitted && !fullName.trim()) { <small class="field-error">{{ language === 'mr' ? 'पूर्ण नाव आवश्यक आहे.' : 'Full name is required.' }}</small> }</label>
                    <label class="booking-field" [class.invalid]="detailsSubmitted && !isValidPhone"><span>{{ language === 'mr' ? 'मोबाइल नंबर *' : 'Phone Number *' }}</span><input type="tel" name="phone" [(ngModel)]="phone" [placeholder]="language === 'mr' ? 'तुमचा मोबाइल नंबर' : 'Enter your mobile number'" pattern="[0-9]{10}" required>@if (detailsSubmitted && !isValidPhone) { <small class="field-error">{{ language === 'mr' ? 'वैध १० अंकी मोबाइल नंबर द्या.' : 'Enter a valid 10-digit mobile number.' }}</small> }</label>
                    <label class="booking-field"><span>{{ language === 'mr' ? 'ईमेल (पर्यायी)' : 'Email Address (Optional)' }}</span><input type="email" name="email" [(ngModel)]="email" [placeholder]="language === 'mr' ? 'तुमचा ईमेल पत्ता' : 'Enter your email address'" ></label></div>
                  </div>

                  <aside class="booking-summary"><div><h3>{{ language === 'mr' ? 'बुकिंग सारांश' : 'Booking Summary' }}</h3><p><span>{{ language === 'mr' ? 'एकूण पाहुणे' : 'Total Guests' }}</span><strong>{{ totalGuests }}</strong></p><p><span>{{ language === 'mr' ? 'भेटीची तारीख' : 'Visit Date' }}</span><strong>{{ visitDate || (language === 'mr' ? 'न निवडलेले' : 'Not selected') }}</strong></p><p><span>{{ language === 'mr' ? 'पॅकेज' : 'Package' }}</span><strong>{{ selectedBookingPackage }}</strong></p></div><div class="booking-total"><small>{{ language === 'mr' ? 'एकूण रक्कम' : 'Total Amount' }}</small><strong>₹{{ bookingTotal }}</strong><span>{{ language === 'mr' ? 'सर्व समाविष्ट' : 'All inclusive' }}</span></div></aside>
                  <button class="booking-next" type="submit">{{ language === 'mr' ? 'पेमेंटवर जा' : 'Continue to Payment' }} <span aria-hidden="true">→</span></button>
                </form>
              } @else {
                <div class="booking-payment">
                  <div class="booking-section"><h3>{{ language === 'mr' ? 'पेमेंट पद्धत निवडा' : 'Select Payment Mode' }}</h3>
                    <div class="payment-options" [class.invalid]="paymentSubmitted && !paymentMode"><label [class.selected]="paymentMode === 'offline'"><input type="radio" name="paymentMode" value="offline" [(ngModel)]="paymentMode"><span>🏪</span><strong>{{ language === 'mr' ? 'ऑफलाइन पेमेंट' : 'Offline Payment' }}</strong><small>{{ language === 'mr' ? 'पार्कात भेट देऊन थेट भरा' : 'Pay directly at the park' }}</small></label>
                    <label [class.selected]="paymentMode === 'online'"><input type="radio" name="paymentMode" value="online" [(ngModel)]="paymentMode"><span>📱</span><strong>{{ language === 'mr' ? 'ऑनलाइन पेमेंट' : 'Online Payment' }}</strong><small>{{ language === 'mr' ? 'UPI वापरून भरा' : 'Pay securely with UPI' }}</small></label></div>
                  </div>

                  @if (paymentMode === 'online') {
                    <div class="online-payment">
                      <div class="upi-details">
                        <h3>{{ language === 'mr' ? 'UPI पेमेंट' : 'UPI Payment' }}</h3>
                        <div class="upi-details__content"><div><p><strong>UPI ID:</strong> <code>{{ upiId }}</code></p><p class="upi-amount">₹{{ bookingTotal }}</p><a [href]="upiPaymentLink" target="_blank" rel="noopener">{{ language === 'mr' ? 'UPI App उघडा' : 'Open UPI App' }}</a></div><img class="upi-qr" src="assets/upi_qr_code.png" alt="UPI QR code"></div>
                      </div>
                      <div class="screenshot-upload">
                        <span>{{ language === 'mr' ? 'पेमेंट प्रमाण पाठवा (पर्यायी)' : 'Share Payment Proof (Optional)' }}</span>
                        <p>{{ language === 'mr' ? 'पेमेंट झाल्यावर स्क्रीनशॉट WhatsApp वर पाठवा.' : 'After payment, send the screenshot to the following mobile number.' }}</p>
                        <a class="whatsapp-share" [href]="whatsappPaymentLink" target="_blank" rel="noopener"><span>{{ language === 'mr' ? 'WhatsApp वर पाठवा' : 'Share on WhatsApp' }}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20l.9-4.3A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.4c.2 0 .4 0 .5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.3.4-.1.7.5 1 1.3 1.8 2.3 2.3.3.2.5.1.7-.1l.7-.8c.2-.2.4-.3.7-.1l1.7.8c.3.1.5.3.5.5 0 .3-.1 1-.5 1.4-.4.4-1 .7-1.7.7-.8 0-2.1-.4-3.8-1.5-1.4-.9-2.5-2.1-3.2-3.4-.8-1.4-.8-2.6-.4-3.3Z"/></svg><b>{{ whatsappNumber }}</b></a>
                        <label class="screen-upload-link">{{ language === 'mr' ? 'किंवा स्क्रीनशॉट संलग्न करा' : 'Or attach a screenshot' }}<input type="file" accept="image/*" (change)="onPaymentScreenshotChange($event)"></label>
                        @if (screenshotName) { <small>{{ screenshotName }}</small> }
                      </div>
                    </div>
                  }

                  <aside class="booking-summary"><div><h3>{{ language === 'mr' ? 'बुकिंग सारांश' : 'Booking Summary' }}</h3><p><span>{{ language === 'mr' ? 'एकूण पाहुणे' : 'Total Guests' }}</span><strong>{{ totalGuests }}</strong></p><p><span>{{ language === 'mr' ? 'भेटीची तारीख' : 'Visit Date' }}</span><strong>{{ visitDate }}</strong></p><p><span>{{ language === 'mr' ? 'पॅकेज' : 'Package' }}</span><strong>{{ selectedBookingPackage }}</strong></p></div><div class="booking-total"><small>{{ language === 'mr' ? 'एकूण रक्कम' : 'Total Amount' }}</small><strong>₹{{ bookingTotal }}</strong><span>{{ language === 'mr' ? 'सर्व समाविष्ट' : 'All inclusive' }}</span></div></aside>
                  @if (bookingSubmitError) { <p class="payment-error">{{ bookingSubmitError }}</p> }
                  @if (paymentSubmitted && !paymentMode) { <p class="payment-error">{{ language === 'mr' ? 'कृपया पेमेंट पद्धत निवडा.' : 'Please select a payment mode.' }}</p> }
                  <div class="booking-actions"><button type="button" class="booking-back" (click)="backToDetails()">← {{ language === 'mr' ? 'मागे' : 'Back' }}</button><button type="button" class="booking-next" (click)="submitBooking()">{{ language === 'mr' ? 'बुकिंग सबमिट करा' : 'Submit Booking' }} <span aria-hidden="true">→</span></button></div>
                </div>
              }
            }
          </div>
        </section>
      } @else if (activePage === 'home') {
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
          <div class="page-intro"><h2>{{ pages[activePage].sectionTitle || pages[activePage].title }}<span>.</span></h2><p>{{ pages[activePage].intro }}</p></div>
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
                      <div class="package-card__actions">
                        <button class="package-card__details" type="button" (click)="openPackageDetails(package, packageDialog)">{{ language === 'mr' ? 'तपशील पाहा' : 'View Details' }}</button>
                        <button class="package-card__book" type="button" (click)="openBooking(package.title)">{{ language === 'mr' ? 'बुक करा' : 'Book Now' }} <span aria-hidden="true">↗</span></button>
                      </div>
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

    <a class="chat-whatsapp" [href]="whatsappChatLink" target="_blank" rel="noopener noreferrer" [attr.aria-label]="language === 'mr' ? 'WhatsApp वर आमच्याशी बोला' : 'Chat with us on WhatsApp'">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20l.9-4.3A8.5 8.5 0 1 1 20.5 11.7Z"/><path d="M8.2 7.8c.2-.5.5-.5.8-.5h.4c.2 0 .4 0 .5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.3.4-.1.7.5 1 1.3 1.8 2.3 2.3.3.2.5.1.7-.1l.7-.8c.2-.2.4-.3.7-.1l1.7.8c.3.1.5.3.5.5 0 .3-.1 1-.5 1.4-.4.4-1 .7-1.7.7-.8 0-2.1-.4-3.8-1.5-1.4-.9-2.5-2.1-3.2-3.4-.8-1.4-.8-2.6-.4-3.3Z"/></svg>
      <span>{{ language === 'mr' ? 'WhatsApp वर बोला' : 'Chat with Us' }}</span>
    </a>

    <footer class="site-footer">
      <a class="brand brand--footer" href="#home" (click)="goHome($event, menuDialog)" [attr.aria-label]="copy.homeAria"><img class="brand__logo" src="assets/WaterPArk%20LOgo.png" [alt]="copy.logoAlt"></a>
      <p>{{ copy.footerTagline }}</p><span>{{ copy.footerCopyright }}</span>
    </footer>
  `,
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly supabase: SupabaseClient = createClient(environment.supabaseUrl, environment.supabaseAnonKey);
  menuOpen = false;
  packageDialogOpen = false;
  selectedPackage: ParkCard | null = null;
  selectedBookingPackage = '';
  bookingStep = 1;
  bookingSuccess = false;
  bookingSubmitError = '';
  confirmedBookingId = '';
  detailsSubmitted = false;
  paymentSubmitted = false;
  paymentMode: 'offline' | 'online' | '' = '';
  visitDate = '';
  adults = 1;
  children = 0;
  guests = 1;
  schoolCategory = '';
  schoolCategoryPrice = 0;
  fullName = '';
  phone = '';
  email = '';
  paymentScreenshot: File | null = null;
  screenshotName = '';
  readonly upiId = '9561627746@ybl';
  language: Language = 'en';
  activePage: 'home' | 'booking' | PageKey = 'home';
  activeSlide = 0;
  autoplayPaused = false;
  private autoplayTimer?: ReturnType<typeof setInterval>;

  readonly googleMapsLink = 'https://maps.app.goo.gl/eUtdWRs5X8rzRKmt6';
  readonly whatsappNumber = '9561627746';
  get whatsappChatLink(): string {
    const message = this.language === 'mr'
      ? 'नमस्कार! मला बावडेकर वॉटर पार्क विषयी माहिती हवी आहे.'
      : 'Hello! I would like information about Bavadekar Water Park.';
    return `https://wa.me/91${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }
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

  get selectedBookingPackageCard(): ParkCard | undefined {
    return this.pages.tickets.cards.find((card) => card.title === this.selectedBookingPackage);
  }

  get isGeneralPackage(): boolean {
    return /GENERAL|सामान्य/.test(this.selectedBookingPackage);
  }

  get isHalfDayPackage(): boolean {
    return /HALF DAY|अर्ध-दिवस/.test(this.selectedBookingPackage);
  }

  get isSchoolPackage(): boolean {
    return /SCHOOL TRIP|स्कूल ट्रिप/.test(this.selectedBookingPackage);
  }

  get minimumVisitDate(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  get isValidPhone(): boolean {
    return /^[0-9]{10}$/.test(this.phone);
  }

  get totalGuests(): number {
    if (this.isGeneralPackage || this.isHalfDayPackage) return this.adults + this.children;
    return this.guests;
  }

  get selectedPackagePriceLabel(): string {
    const card = this.selectedBookingPackageCard;
    return card?.badge === 'Water Park' || card?.badge === 'वॉटर पार्क' ? '₹500' : card?.prices?.[0]?.amount || '';
  }

  get bookingTotal(): number {
    if (this.isGeneralPackage) return (this.adults * 1000) + (this.children * 600);
    if (this.isHalfDayPackage) return (this.adults * 500) + (this.children * 400);
    if (this.isSchoolPackage) return this.guests * this.schoolCategoryPrice;
    return this.guests * 550;
  }

  get upiPaymentLink(): string {
    const data = `upi://pay?pa=${encodeURIComponent(this.upiId)}&pn=${encodeURIComponent('Bavadekar Water Park')}&am=${this.bookingTotal}&cu=INR`;
    return data;
  }

  get whatsappPaymentLink(): string {
    const message = `Payment screenshot for ${this.selectedBookingPackage}\nName: ${this.fullName}\nMobile: ${this.phone}\nVisit Date: ${this.visitDate}\nAmount: ₹${this.bookingTotal}`;
    return `https://wa.me/91${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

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
    this.activePage = pageKey === 'home' ? 'home' : pageKey === 'booking' ? 'booking' : this.menuItems.find((item) => item.key === pageKey)?.key ?? 'home';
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

  openPackageDetails(packageCard: ParkCard, dialog: HTMLDialogElement): void {
    this.selectedPackage = packageCard;
    this.packageDialogOpen = true;
    dialog.showModal();
  }

  closePackageDetails(dialog: HTMLDialogElement): void {
    dialog.close();
    this.packageDialogOpen = false;
  }

  closePackageOnBackdrop(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.target === dialog) this.closePackageDetails(dialog);
  }

  openBooking(packageTitle: string): void {
    this.selectedBookingPackage = packageTitle;
    this.resetBooking();
    this.activePage = 'booking';
    window.history.pushState({ page: 'booking' }, '', '#booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetBooking(): void {
    this.bookingStep = 1;
    this.bookingSuccess = false;
    this.bookingSubmitError = '';
    this.confirmedBookingId = '';
    this.detailsSubmitted = false;
    this.paymentSubmitted = false;
    this.paymentMode = '';
    this.visitDate = '';
    this.adults = 1;
    this.children = 0;
    this.guests = 1;
    this.schoolCategory = '';
    this.schoolCategoryPrice = 0;
    this.fullName = '';
    this.phone = '';
    this.email = '';
    this.paymentScreenshot = null;
    this.screenshotName = '';
  }

  updateSchoolCategory(): void {
    const selected = this.selectedBookingPackageCard?.prices?.find((price) => price.label === this.schoolCategory);
    this.schoolCategoryPrice = selected ? Number(selected.amount.replace(/[^0-9]/g, '')) : 0;
  }

  changeCount(field: 'adults' | 'children' | 'guests', change: number): void {
    if (field === 'adults') this.adults = Math.max(1, this.adults + change);
    if (field === 'children') this.children = Math.max(0, this.children + change);
    if (field === 'guests') this.guests = Math.max(1, this.guests + change);
  }

  goToPayment(form: NgForm): void {
    this.detailsSubmitted = true;
    const schoolValid = !this.isSchoolPackage || (!!this.schoolCategory && this.schoolCategoryPrice >= 0);
    const guestsValid = this.isGeneralPackage || this.isHalfDayPackage ? this.totalGuests > 0 : this.guests > 0;
    if (form.valid && this.visitDate && this.isValidPhone && this.fullName.trim() && schoolValid && guestsValid) {
      this.bookingStep = 2;
      window.requestAnimationFrame(() => {
        document.querySelector('.booking-form-wrap')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  backToDetails(): void {
    this.bookingStep = 1;
    window.requestAnimationFrame(() => {
      document.querySelector('.booking-form-wrap')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  onPaymentScreenshotChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.paymentScreenshot = file;
    this.screenshotName = file?.name || '';
  }

  async submitBooking(): Promise<void> {

    const booking = {
      id: `BWP-${Date.now().toString().slice(-8)}`,
      packageName: this.selectedBookingPackage,
      visitDate: this.visitDate,
      adults: this.isGeneralPackage ? this.adults : 0,
      children: (this.isGeneralPackage || this.isHalfDayPackage) ? this.children : 0,
      guests: this.totalGuests,
      schoolCategory: this.isSchoolPackage ? this.schoolCategory : '',
      fullName: this.fullName,
      phone: this.phone,
      email: this.email,
      paymentMode: this.paymentMode,
      paymentScreenshotName: this.screenshotName,
      totalAmount: this.bookingTotal,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    let paymentScreenshotUrl: string | null = null;
    if (this.paymentMode === 'online' && this.paymentScreenshot) {
      const extension = this.paymentScreenshot.name.split('.').pop()?.toLowerCase() || 'jpg';
      const proofPath = `${booking.id}.${extension}`;
      const { data: uploadData, error: uploadError } = await this.supabase.storage
        .from('payment-proofs')
        .upload(proofPath, this.paymentScreenshot, { contentType: this.paymentScreenshot.type, upsert: false });
      if (!uploadError && uploadData) {
        const { data: publicUrl } = this.supabase.storage.from('payment-proofs').getPublicUrl(uploadData.path);
        paymentScreenshotUrl = publicUrl.publicUrl;
      }
    }

    const { error: insertError } = await this.supabase.from('bookings').insert({
      booking_id: booking.id,
      package_name: booking.packageName,
      visit_date: booking.visitDate,
      full_name: booking.fullName,
      phone: booking.phone,
      email: booking.email || null,
      guests: booking.guests,
      adults: booking.adults,
      children: booking.children,
      school_category: booking.schoolCategory || null,
      payment_mode: booking.paymentMode,
      payment_status: 'pending',
      payment_screenshot_url: paymentScreenshotUrl,
      total_amount: booking.totalAmount,
      status: 'pending',
    });

    if (insertError) {
      console.error(insertError);
      this.bookingSuccess = false;
      this.bookingSubmitError = this.language === 'mr'
        ? 'बुकिंग जतन करता आली नाही. कृपया पुन्हा प्रयत्न करा.'
        : 'Could not save the booking. Please try again.';
      return;
    }

    if (this.paymentMode === 'online' && this.paymentScreenshot) {
      const message = `Payment screenshot for ${this.selectedBookingPackage}\nName: ${this.fullName}\nMobile: ${this.phone}\nDate: ${this.visitDate}\nAmount: ₹${this.bookingTotal}\nBooking ID: ${booking.id}`;
      if (navigator.share && navigator.canShare?.({ files: [this.paymentScreenshot] })) {
        try { await navigator.share({ text: message, files: [this.paymentScreenshot] }); } catch { /* User cancelled sharing. */ }
      } else {
        window.open(`https://wa.me/91${this.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      }
    }

    this.confirmedBookingId = booking.id;
    this.bookingSuccess = true;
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
