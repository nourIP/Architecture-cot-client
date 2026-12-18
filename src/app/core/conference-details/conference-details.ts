import { Component, OnInit, inject } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private conferenceService = inject(ConferenceService);

  conference?: Conference;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);
    if (!Number.isNaN(id)) {
      this.conference = this.conferenceService.getConferenceById(id);
    }
  }

  inscrire(): void {
    if (this.conference) {
      this.conferenceService.inscrire(this.conference);
    }
  }

  like(): void {
    if (this.conference) {
      this.conferenceService.like(this.conference);
    }
  }

  addToFavorite(): void {
    if (this.conference) {
      const added = this.conferenceService.addToFavorite(this.conference);
      if (!added) {
        alert(this.conference.titre + ' est deja dans vos favoris !');
      }
    }
  }
}
