import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-confrence-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './confrence-list.html',
  styleUrl: './confrence-list.css',
})
export class ConfrenceList {
  private conferenceService = inject(ConferenceService);

  get confList(): Conference[] {
    return this.conferenceService.getConferences();
  }

  get favorites(): Conference[] {
    return this.conferenceService.getFavorites();
  }

  addToFavorite(conf: Conference): void {
    const added = this.conferenceService.addToFavorite(conf);
    if (!added) {
      alert(conf.titre + ' est deja dans vos favoris !');
    }
  }
}
