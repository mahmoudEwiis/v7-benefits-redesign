import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { I18n } from '../../../../core/i18n/i18n';
import { UI } from '../../../../core/i18n/ui-strings';
import { DomSanitizer } from '@angular/platform-browser';
import { BRAND_VIDEO } from '../../../../core/data/site-content';
import { Icon } from '../../../../shared/components/icon/icon';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

/**
 * YouTube "facade": shows a lightweight poster and only injects the
 * (privacy-enhanced) iframe after the user asks to play. Saves ~1MB of
 * third-party JS on page load.
 */
@Component({
  selector: 'app-video',
  imports: [Icon, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './video.html',
  styleUrl: './video.scss',
})
export class Video {
  protected readonly i18n = inject(I18n);
  protected readonly ui = UI;
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly video = BRAND_VIDEO;
  protected readonly playing = signal(false);
  protected readonly src = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${this.video.youtubeId}?autoplay=1&rel=0`,
    ),
  );
}
