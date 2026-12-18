import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-conference-liste',
  imports: [DatePipe, FormsModule, RouterLink],
  templateUrl: './conference-liste.html',
  styleUrl: './conference-liste.css',
})
export class ConferenceListe {
  private conferenceService = inject(ConferenceService);
  searchQuery: string = '';

  get conferences(): Conference[] {
    return this.conferenceService.getConferences();
  }

  filteredConferences(): Conference[] {
    if (!this.searchQuery.trim()) {
      return this.conferences;
    }
    return this.conferences.filter((c) =>
      c.titre.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  inscrire(conf: Conference): void {
    this.conferenceService.inscrire(conf);
  }

  like(conf: Conference): void {
    this.conferenceService.like(conf);
  }
}

export { Conference };
